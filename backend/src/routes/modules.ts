import { Router } from 'express';
import { prisma } from '../lib/prisma';

export const modulesRouter = Router();

// GET /api/modules/:id - Get specific module with its active AI draft
modulesRouter.get('/:id', async (req: any, res) => {
  try {
    const { id } = req.params;
    
    // We must ensure the user has access to the module's submission
    const module = await prisma.module.findFirst({
      where: { 
        id,
        submission: { orgId: req.user.orgId }
      },
      include: {
        aiDrafts: {
          where: { status: 'PENDING' },
          orderBy: { generatedAt: 'desc' },
          take: 1
        },
        complianceIssues: true
      }
    });

    if (!module) return res.status(404).json({ error: 'Module not found' });
    
    res.json({ data: module });
  } catch (error) {
    console.error('Error fetching module:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/modules/:id/content - Save manual edits and create a new version
modulesRouter.put('/:id/content', async (req: any, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user.userId;

    const module = await prisma.module.findFirst({
      where: { id, submission: { orgId: req.user.orgId } }
    });

    if (!module) return res.status(404).json({ error: 'Module not found' });

    // Use transaction to update module and save version history
    const updatedModule = await prisma.$transaction(async (tx) => {
      const updated = await tx.module.update({
        where: { id },
        data: { 
          content,
          status: 'DRAFT',
          version: { increment: 1 }
        }
      });

      // Append to version history
      await tx.moduleVersion.create({
        data: {
          moduleId: id,
          versionNumber: updated.version,
          content,
          savedBy: userId
        }
      });

      return updated;
    });

    res.json({ data: updatedModule, message: 'Module saved successfully' });
  } catch (error) {
    console.error('Error saving module:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/modules/:id/approve - HITL digital sign-off
modulesRouter.post('/:id/approve', async (req: any, res) => {
  try {
    const { id } = req.params;
    const { role, name } = req.user;

    // RBAC check: Only approvers can sign off
    if (role !== 'APPROVER' && role !== 'ORG_ADMIN') {
      return res.status(403).json({ error: 'Insufficient permissions for digital sign-off' });
    }

    const module = await prisma.module.update({
      where: { id },
      data: {
        status: 'APPROVED',
        approvedBy: name,
        approvedAt: new Date()
      }
    });

    res.json({ data: module, message: 'Module electronically approved' });
  } catch (error) {
    console.error('Error approving module:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
