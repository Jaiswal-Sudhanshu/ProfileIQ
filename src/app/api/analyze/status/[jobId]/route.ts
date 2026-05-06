import { NextResponse } from 'next/server';
import { activeJobs } from '@/lib/jobs';

export async function GET(
  req: Request,
  context: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await context.params;
    
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
    }

    const job = activeJobs.get(jobId);

    if (!job) {
      return NextResponse.json({ error: 'Job not found or expired' }, { status: 404 });
    }

    return NextResponse.json(job);
    
  } catch (error) {
    console.error('[API_ANALYZE_STATUS] Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
