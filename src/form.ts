import * as vscode from 'vscode';
import { TagFormResult } from './types';

const ENGINES = ['ChatGPT', 'Claude', 'Copilot', 'Gemini', 'Other'];

function orderedEngineChoices(defaultEngine: string): string[] {
  if (ENGINES.includes(defaultEngine)) {
    return [defaultEngine, ...ENGINES.filter((e) => e !== defaultEngine)];
  }
  return ENGINES;
}

/**
 * Shows the tagging form. Commit hash is only asked when editing, as it does not exist yet at tag time.
 * Returns undefined if the student cancels at any step.
 */
export async function promptForTagForm(
  defaults: {
    studentCode: string;
    engine: string;
    prompt?: string;
    description?: string;
    notes?: string;
    commitHash?: string;
  },
  editing = false
): Promise<TagFormResult | undefined> {
  const total = editing ? 6 : 5;
  const studentCode = await vscode.window.showInputBox({
    title: `Tag AI Code (1/${total})`,
    prompt: 'Student code (not your name)',
    value: defaults.studentCode,
    ignoreFocusOut: true,
    validateInput: (v) => (v.trim() ? undefined : 'Required'),
  });
  if (studentCode === undefined) {
    return undefined;
  }

  const enginePick = await vscode.window.showQuickPick(orderedEngineChoices(defaults.engine), {
    title: `Tag AI Code (2/${total})`,
    placeHolder: 'AI engine',
    ignoreFocusOut: true,
  });
  if (enginePick === undefined) {
    return undefined;
  }

  let engine = enginePick;
  if (enginePick === 'Other') {
    const customEngine = await vscode.window.showInputBox({
      title: `Tag AI Code (2/${total}) — Other engine`,
      prompt: 'Enter the AI engine name',
      ignoreFocusOut: true,
      validateInput: (v) => (v.trim() ? undefined : 'Required'),
    });
    if (customEngine === undefined) {
      return undefined;
    }
    engine = customEngine;
  }

  const prompt = await vscode.window.showInputBox({
    title: `Tag AI Code (3/${total})`,
    prompt: 'Prompt used to generate this code',
    value: defaults.prompt ?? '',
    ignoreFocusOut: true,
    validateInput: (v) => (v.trim() ? undefined : 'Required'),
  });
  if (prompt === undefined) {
    return undefined;
  }

  const description = await vscode.window.showInputBox({
    title: `Tag AI Code (4/${total})`,
    prompt: 'What does this code do?',
    value: defaults.description ?? '',
    ignoreFocusOut: true,
    validateInput: (v) => (v.trim() ? undefined : 'Required'),
  });
  if (description === undefined) {
    return undefined;
  }

  const notes = await vscode.window.showInputBox({
    title: `Tag AI Code (5/${total})`,
    prompt: 'Your understanding notes, in your own words (you can add these later with Edit AI Tag)',
    value: defaults.notes ?? '',
    ignoreFocusOut: true,
  });
  if (notes === undefined) {
    return undefined;
  }

  let commitHash = defaults.commitHash ?? '';
  if (editing) {
    const entered = await vscode.window.showInputBox({
      title: `Tag AI Code (6/${total})`,
      prompt: 'Commit hash for this AI code (leave blank if not committed yet)',
      value: commitHash,
      ignoreFocusOut: true,
    });
    if (entered === undefined) {
      return undefined;
    }
    commitHash = entered.trim();
  }

  return { studentCode, engine, prompt, description, notes, commitHash };
}
