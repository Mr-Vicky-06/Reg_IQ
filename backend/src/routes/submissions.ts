import { Router } from 'express';
import { prisma } from '../lib/prisma';

export const submissionsRouter = Router();

// GET /api/submissions - List all submissions for user's org
submissionsRouter.get('/', async (req: any, res) => {
  try {
    const orgId = req.user.orgId; // Injected by auth middleware
    const submissions = await prisma.submission.findMany({
      where: { orgId },
      include: {
        creator: { select: { name: true } },
        modules: { select: { moduleNumber: true, status: true, complianceScore: true } }
      },
      orderBy: { deadline: 'asc' }
    });
    res.json({ data: submissions });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/submissions - Create a new submission + scaffold 5 modules
submissionsRouter.post('/', async (req: any, res) => {
  try {
    const orgId = req.user.orgId;
    const userId = req.user.userId;
    const { drugName, indication, drugClass, targetMarket, submissionType, deadline } = req.body;

    // Use a transaction to create the submission and all 5 modules at once
    const result = await prisma.$transaction(async (tx) => {
      const submission = await tx.submission.create({
        data: {
          orgId,
          drugName,
          indication,
          drugClass,
          targetMarket,
          submissionType,
          status: 'DRAFT',
          deadline: deadline ? new Date(deadline) : null,
          createdBy: userId
        }
      });

      // Scaffold the 5 primary eCTD modules
      const moduleData = [
        { moduleNumber: 'M1', sectionCode: '1.0', title: 'Administrative Information', status: 'EMPTY' },
        { moduleNumber: 'M2', sectionCode: '2.0', title: 'Common Technical Document Summaries', status: 'EMPTY' },
        { moduleNumber: 'M3', sectionCode: '3.0', title: 'Quality', status: 'EMPTY' },
        { moduleNumber: 'M4', sectionCode: '4.0', title: 'Nonclinical Study Reports', status: 'EMPTY' },
        { moduleNumber: 'M5', sectionCode: '5.0', title: 'Clinical Study Reports', status: 'EMPTY' }
      ];

      await tx.module.createMany({
        data: moduleData.map(m => ({ ...m, submissionId: submission.id }))
      });

      return submission;
    });

    res.status(201).json({ data: result, message: 'Submission created successfully' });
  } catch (error) {
    console.error('Error creating submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/submissions/:id - Get full submission details
submissionsRouter.get('/:id', async (req: any, res) => {
  try {
    const { id } = req.params;
    const submission = await prisma.submission.findUnique({
      where: { id, orgId: req.user.orgId },
      include: {
        modules: true,
        complianceReports: { orderBy: { generatedAt: 'desc' }, take: 1 }
      }
    });

    if (!submission) return res.status(404).json({ error: 'Submission not found' });
    
    res.json({ data: submission });
  } catch (error) {
    console.error('Error fetching submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
