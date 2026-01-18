import { Response, NextFunction } from "express";
import { Role } from "@prisma/client";
import { verifyToken } from "../lib/jwt.js";
import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest } from "../types/index.js";

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized - No token provided" });
    return;
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyToken(token);

  if (!payload) {
    res.status(401).json({ error: "Unauthorized - Invalid token" });
    return;
  }

  // Check if user is still active
  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: { isActive: true, role: true },
  });

  if (!user || !user.isActive) {
    res.status(401).json({ error: "Unauthorized - Account deactivated" });
    return;
  }

  // Update role from database in case it changed
  req.user = { ...payload, role: user.role };
  next();
}

export function requireRoles(...allowedRoles: Role[]) {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ error: "Forbidden - Insufficient permissions" });
      return;
    }

    next();
  };
}

export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  return requireRoles("admin", "it")(req, res, next);
}

export function requireIT(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  return requireRoles("it")(req, res, next);
}
