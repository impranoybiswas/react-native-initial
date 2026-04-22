#!/usr/bin/env node

"use strict";

const path = require("path");
const fs = require("fs-extra");
const { execSync } = require("child_process");
const chalk = require("chalk");
const ora = require("ora");
const prompts = require("prompts");

// ─── Helpers ────────────────────────────────────────────────────────────────

function log(msg) {
  console.log(msg);
}

function success(msg) {
  log(chalk.green("✔ ") + msg);
}

function info(msg) {
  log(chalk.cyan("ℹ ") + msg);
}

function warn(msg) {
  log(chalk.yellow("⚠ ") + msg);
}

function error(msg) {
  log(chalk.red("✖ ") + msg);
}

function banner() {
  console.log();
  console.log(chalk.bold.blueBright("  ╔══════════════════════════════════╗"));
  console.log(
    chalk.bold.blueBright("  ║   react-native-initial  🚀           ║"),
  );
  console.log(chalk.bold.blueBright("  ║   Expo + NativeWind + TypeScript  ║"));
  console.log(chalk.bold.blueBright("  ╚══════════════════════════════════╝"));
  console.log();
}

// ─── Replace placeholders recursively in all files ──────────────────────────

function replacePlaceholders(dir, appName) {
  const slug = appName.toLowerCase().replace(/\s+/g, "-");
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      replacePlaceholders(fullPath, appName);
    } else {
      try {
        let content = fs.readFileSync(fullPath, "utf8");
        const original = content;

        content = content
          .replace(/rn-starter/g, slug)
          .replace(/RN Starter/g, appName)
          .replace(
            /com\.yourname\.rnstarter/g,
            `com.yourname.${slug.replace(/-/g, "")}`,
          )
          .replace(/rnstarter/g, slug.replace(/-/g, ""));

        if (content !== original) {
          fs.writeFileSync(fullPath, content, "utf8");
        }
      } catch {
        // skip binary files
      }
    }
  }
}

// ─── Copy template ───────────────────────────────────────────────────────────

async function copyTemplate(targetDir) {
  const templateDir = path.join(__dirname, "template");

  if (!fs.existsSync(templateDir)) {
    throw new Error(
      "Template folder not found. Make sure the CLI is installed correctly.",
    );
  }

  await fs.copy(templateDir, targetDir, {
    filter: (src) => {
      const rel = path.relative(templateDir, src);
      // skip node_modules and .expo cache if somehow present
      return !rel.startsWith("node_modules") && !rel.startsWith(".expo");
    },
  });
}

// ─── Install dependencies ────────────────────────────────────────────────────

function installDeps(targetDir) {
  // Detect package manager
  let pm = "npm";
  try {
    execSync("yarn --version", { stdio: "ignore" });
    pm = "yarn";
  } catch {}

  const installCmd = pm === "yarn" ? "yarn" : "npm install --legacy-peer-deps";

  execSync(installCmd, {
    cwd: targetDir,
    stdio: "inherit",
  });

  return pm;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  banner();

  // Get app name from CLI args or prompt
  let appName = process.argv[2];

  if (!appName) {
    const response = await prompts({
      type: "text",
      name: "appName",
      message: "What is your app name?",
      initial: "my-app",
      validate: (val) =>
        val.trim().length > 0 ? true : "App name cannot be empty",
    });

    if (!response.appName) {
      error("Cancelled.");
      process.exit(1);
    }

    appName = response.appName.trim();
  }

  // Ask about installing deps
  const { shouldInstall } = await prompts({
    type: "confirm",
    name: "shouldInstall",
    message: "Install dependencies now?",
    initial: true,
  });

  const targetDir = path.resolve(process.cwd(), appName);

  // Check if folder already exists
  if (fs.existsSync(targetDir)) {
    const { overwrite } = await prompts({
      type: "confirm",
      name: "overwrite",
      message: `Folder "${appName}" already exists. Overwrite?`,
      initial: false,
    });

    if (!overwrite) {
      error("Cancelled.");
      process.exit(1);
    }

    await fs.remove(targetDir);
  }

  console.log();
  info(`Creating ${chalk.bold(appName)} in ${chalk.dim(targetDir)}`);
  console.log();

  // ── Step 1: Copy template
  const copySpinner = ora("Copying template files...").start();
  try {
    await copyTemplate(targetDir);
    replacePlaceholders(targetDir, appName);
    copySpinner.succeed("Template files copied");
  } catch (err) {
    copySpinner.fail("Failed to copy template");
    error(err.message);
    process.exit(1);
  }

  // ── Step 2: Rename _gitignore → .gitignore (npm strips .gitignore on publish)
  const gitignoreSrc = path.join(targetDir, "_gitignore");
  const gitignoreDest = path.join(targetDir, ".gitignore");
  if (fs.existsSync(gitignoreSrc)) {
    fs.renameSync(gitignoreSrc, gitignoreDest);
  }

  // ── Step 3: Install deps
  if (shouldInstall) {
    console.log();
    const installSpinner = ora("Installing dependencies...\n").start();
    installSpinner.stop();
    try {
      const pm = installDeps(targetDir);
      success(`Dependencies installed with ${pm}`);
    } catch {
      warn("Dependency installation failed. Run manually:");
      warn(`  cd ${appName} && npm install --legacy-peer-deps`);
    }
  }

  // ── Done!
  console.log();
  console.log(chalk.bold.green("  🎉 Project created successfully!"));
  console.log();
  console.log(chalk.white("  Next steps:"));
  console.log();
  console.log(chalk.cyan(`  cd ${appName}`));
  if (!shouldInstall) {
    console.log(chalk.cyan("  npm install --legacy-peer-deps"));
  }
  console.log(chalk.cyan("  cp .env.example .env"));
  console.log(chalk.cyan("  npx expo start"));
  console.log();
  console.log(
    chalk.dim("  Tip: Open src/app/(tabs)/index.tsx to start building!"),
  );
  console.log();
}

main().catch((err) => {
  error(err.message);
  process.exit(1);
});
