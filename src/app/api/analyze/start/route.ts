import { NextResponse } from 'next/server';
import { UNI1Orchestrator } from '@/lib/uni1/orchestrator';
import { UNI1LinkedInScraper, UNI1AIAnalyzer } from '@/lib/uni1/plugins';

import { activeJobs } from '@/lib/jobs';

// Initialize the UNI1 Engine Pipeline
const uni1 = new UNI1Orchestrator();
uni1.registerPlugin(new UNI1LinkedInScraper());
uni1.registerPlugin(new UNI1AIAnalyzer());

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url || !url.includes('linkedin.com/in/')) {
      return NextResponse.json({ error: 'Invalid LinkedIn URL provided' }, { status: 400 });
    }

    const jobId = 'job_' + Math.random().toString(36).substring(7);

    // Initialize job in queue
    activeJobs.set(jobId, {
      status: 'PROCESSING',
      progress: 10,
      stepName: 'Booting UNI1 Orchestrator...',
      url,
      createdAt: Date.now()
    });

    // Run the UNI1 integration pipeline in the background
    (async () => {
      try {
        const job = activeJobs.get(jobId);
        
        // Update Step: Scraping
        job.progress = 40;
        job.stepName = 'Executing UNI1 LinkedIn Scraper...';
        activeJobs.set(jobId, job);
        
        // Await minimal artificial delay for UI animation
        await new Promise(r => setTimeout(r, 2000));
        
        // Update Step: AI Analysis
        job.progress = 75;
        job.stepName = 'UNI1 NLP & Scoring Engines active...';
        activeJobs.set(jobId, job);
        
        // Execute the UNI1 Pipeline!
        const finalResult = await uni1.runPipeline({ jobId, url }, [
          'UNI1_LinkedIn_Scraper',
          'UNI1_AI_Analyzer'
        ]);

        await new Promise(r => setTimeout(r, 1500));

        job.status = 'COMPLETED';
        job.progress = 100;
        job.stepName = 'Complete';
        job.result = finalResult;
        
        activeJobs.set(jobId, job);
      } catch (err: any) {
        console.error('UNI1 Pipeline Error:', err);
        const job = activeJobs.get(jobId);
        job.status = 'FAILED';
        job.error = err.message || 'UNI1 Integration Failed';
        activeJobs.set(jobId, job);
      }
    })();

    return NextResponse.json({ 
      success: true, 
      jobId,
      message: 'Analysis queued via UNI1 successfully' 
    });
    
  } catch (error) {
    console.error('[API_ANALYZE_START] Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
