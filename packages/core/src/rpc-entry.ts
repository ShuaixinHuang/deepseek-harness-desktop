#!/usr/bin/env node

import process from "node:process";
import { runDeepSeekHarnessDesktopProcess } from "./cli-runtime.js";

void runDeepSeekHarnessDesktopProcess(process.argv.slice(2));
