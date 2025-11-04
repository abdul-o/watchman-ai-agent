
// src/mastra/index.ts (CLEANED)

import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { VercelDeployer } from "@mastra/deployer-vercel";


// Import only agent
import { watchmanAgent } from "./agents/watchman-agent"; 


export const mastra = new Mastra({

    agents: {
    
        watchman: watchmanAgent, 
    },
    
    logger: new PinoLogger({
        name: 'Mastra',
        level: 'info',
    }),
    telemetry: {
        enabled: false, 
    },
    observability: {
        default: { enabled: true }, 
    },
    deployer: new VercelDeployer(),
});