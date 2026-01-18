import { Router, Response } from "express";
import { z } from "zod";
import { Role } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { authMiddleware, requireAdmin } from "../middleware/auth.js";
import { AuthenticatedRequest } from "../types/index.js";

const router = Router();

// All admin routes require authentication and admin/it role
router.use(authMiddleware);
router.use(requireAdmin);

// Validation schemas
const updateRoleSchema = z.object({
  role: z.enum(["regular_user", "admin", "it"]),
});

const updateStatusSchema = z.object({
  isActive: z.boolean(),
});

const listUsersQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  search: z.string().optional(),
  role: z.enum(["regular_user", "admin", "it"]).optional(),
  isActive: z.enum(["true", "false"]).optional(),
  sortBy: z.enum(["createdAt", "email", "companyName"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

// GET /api/admin/users - List all users with pagination and filters
router.get("/users", async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const query = listUsersQuerySchema.parse(req.query);
    const { page, limit, search, role, isActive, sortBy, sortOrder } = query;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { email: { contains: search, mode: "insensitive" } },
        { companyName: { contains: search, mode: "insensitive" } },
      ];
    }

    if (role) {
      where.role = role;
    }

    if (isActive !== undefined) {
      where.isActive = isActive === "true";
    }

    // Get total count and users
    const [total, users] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          companyName: true,
          phone: true,
          countryCode: true,
          subdomain: true,
          role: true,
          isActive: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
        },
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: "Validation failed",
        details: error.errors,
      });
      return;
    }

    console.error("List users error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/admin/users/:id - Get single user details
router.get("/users/:id", async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        companyName: true,
        phone: true,
        countryCode: true,
        subdomain: true,
        role: true,
        isActive: true,
        isVerified: true,
        googleId: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: { sessions: true },
        },
      },
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.json({
      user: {
        ...user,
        hasGoogleLinked: !!user.googleId,
        googleId: undefined,
        activeSessions: user._count.sessions,
        _count: undefined,
      },
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PATCH /api/admin/users/:id/role - Update user role
router.patch("/users/:id/role", async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { role } = updateRoleSchema.parse(req.body);

    // Prevent self-demotion for safety
    if (id === req.user?.userId && role === "regular_user") {
      res.status(400).json({ error: "Cannot demote your own account" });
      return;
    }

    // Only IT can assign IT role
    if (role === "it" && req.user?.role !== "it") {
      res.status(403).json({ error: "Only IT users can assign the IT role" });
      return;
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Prevent changing IT role unless you're IT
    if (user.role === "it" && req.user?.role !== "it") {
      res.status(403).json({ error: "Only IT users can modify IT accounts" });
      return;
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { role: role as Role },
      select: {
        id: true,
        email: true,
        companyName: true,
        role: true,
        isActive: true,
      },
    });

    res.json({ message: "User role updated successfully", user: updatedUser });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: "Validation failed",
        details: error.errors,
      });
      return;
    }

    console.error("Update role error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PATCH /api/admin/users/:id/status - Activate/deactivate user
router.patch("/users/:id/status", async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isActive } = updateStatusSchema.parse(req.body);

    // Prevent self-deactivation
    if (id === req.user?.userId && !isActive) {
      res.status(400).json({ error: "Cannot deactivate your own account" });
      return;
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Prevent deactivating IT users unless you're IT
    if (user.role === "it" && req.user?.role !== "it") {
      res.status(403).json({ error: "Only IT users can modify IT accounts" });
      return;
    }

    // If deactivating, also invalidate all sessions
    if (!isActive) {
      await prisma.$transaction([
        prisma.user.update({
          where: { id },
          data: { isActive },
        }),
        prisma.session.deleteMany({
          where: { userId: id },
        }),
      ]);
    } else {
      await prisma.user.update({
        where: { id },
        data: { isActive },
      });
    }

    const updatedUser = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        companyName: true,
        role: true,
        isActive: true,
      },
    });

    res.json({
      message: isActive ? "User activated successfully" : "User deactivated successfully",
      user: updatedUser,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: "Validation failed",
        details: error.errors,
      });
      return;
    }

    console.error("Update status error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /api/admin/users/:id/sessions - Invalidate all user sessions
router.delete("/users/:id/sessions", async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Prevent invalidating IT sessions unless you're IT
    if (user.role === "it" && req.user?.role !== "it") {
      res.status(403).json({ error: "Only IT users can modify IT accounts" });
      return;
    }

    const result = await prisma.session.deleteMany({
      where: { userId: id },
    });

    res.json({
      message: `Invalidated ${result.count} session(s)`,
      sessionsInvalidated: result.count,
    });
  } catch (error) {
    console.error("Invalidate sessions error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/admin/stats - Get admin dashboard stats
router.get("/stats", async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const [
      totalUsers,
      activeUsers,
      usersByRole,
      recentUsers,
      activeSessions,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.user.groupBy({
        by: ["role"],
        _count: { role: true },
      }),
      prisma.user.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
          },
        },
      }),
      prisma.session.count({
        where: {
          expiresAt: { gt: new Date() },
        },
      }),
    ]);

    const roleStats = usersByRole.reduce(
      (acc, item) => {
        acc[item.role] = item._count.role;
        return acc;
      },
      {} as Record<string, number>
    );

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        newUsersLast30Days: recentUsers,
        activeSessions,
        usersByRole: roleStats,
      },
    });
  } catch (error) {
    console.error("Get stats error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
