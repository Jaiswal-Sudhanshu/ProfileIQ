export interface UNI1Context {
  jobId: string;
  url: string;
}

export interface Plugin {
  name: string;
  execute: (context: UNI1Context, payload?: any) => Promise<any>;
}

export class UNI1Orchestrator {
  private plugins: Map<string, Plugin> = new Map();

  registerPlugin(plugin: Plugin) {
    this.plugins.set(plugin.name, plugin);
  }

  async runPipeline(context: UNI1Context, pipelineSequence: string[]) {
    let payload = null;
    for (const pluginName of pipelineSequence) {
      const plugin = this.plugins.get(pluginName);
      if (!plugin) throw new Error(`UNI1 Plugin ${pluginName} not found`);
      
      console.log(`[UNI1 Orchestrator] Executing ${pluginName}...`);
      payload = await plugin.execute(context, payload);
    }
    return payload;
  }
}
