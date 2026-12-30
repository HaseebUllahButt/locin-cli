import * as path from 'node:path';
import type { I18nextDetectionResult } from './i18next';

// Existing JSON adapters support one message object per language.
// They do not load framework-specific configuration or parse application source.
const localePattern = /^[a-z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/;

export type JsonLocaleFramework = 'vue-i18n' | 'next-intl';

type FrameworkDependencies = Pick<I18nextDetectionResult,
  'hasI18nextDependency' | 'hasReactI18nextDependency' | 'hasVueI18nDependency' | 'hasNextIntlDependency'>;

export function jsonLocaleFramework(detection: FrameworkDependencies): JsonLocaleFramework | undefined {
  if (detection.hasI18nextDependency || detection.hasReactI18nextDependency) return undefined;
  // Preserve the existing Vue adapter when both JSON-based libraries are declared.
  if (detection.hasVueI18nDependency) return 'vue-i18n';
  if (detection.hasNextIntlDependency) return 'next-intl';
  return undefined;
}

export function jsonLocaleCode(file: string): string | undefined {
  const name = path.basename(file, '.json');
  return file.endsWith('.json') && localePattern.test(name) ? name : undefined;
}

export function jsonSourceLanguage(args: Record<string, unknown>, fallback: string): string {
  for (const value of [args.source, args['source-language']]) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return fallback;
}

export function resolveJsonLocaleSource(
  localeFiles: string[],
  sourceLanguage: string,
  configuredPath: string,
  framework: JsonLocaleFramework,
): string {
  const candidates = localeFiles.filter(
    (file) => jsonLocaleCode(file)?.toLowerCase() === sourceLanguage.toLowerCase(),
  );
  const configured = candidates.find((file) => path.normalize(file) === path.normalize(configuredPath));
  if (configured) return configured;
  if (candidates.length === 1) return candidates[0]!;
  if (candidates.length === 0) {
    throw new Error(`No ${framework} JSON locale found for source language ${sourceLanguage}. Set --source or sourceLanguage to an existing locale.`);
  }
  throw new Error(`Multiple ${framework} JSON locales found for ${sourceLanguage}. Set localeOutputPath in .locin-cli.json to select one.`);
}

export function jsonLocalePath(sourceFile: string, language: string): string {
  if (!localePattern.test(language)) throw new Error(`Invalid locale code: ${language}`);
  return path.join(path.dirname(sourceFile), `${language}.json`);
}
