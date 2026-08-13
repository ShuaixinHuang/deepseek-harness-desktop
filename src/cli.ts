#!/usr/bin/env node

import process from "node:process";
import { runDeepSeekHarnessDesktopProcess } from "../packages/core/dist/index.js";

void runDeepSeekHarnessDesktopProcess(process.argv.slice(2));
