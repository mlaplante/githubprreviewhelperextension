/**
 * Rules Index - Central export point for all rules
 *
 * Exports all available rules organized by language and category
 */
import { getHTMLSecurityRules } from './html-security';
import { getHTMLSecurityExtendedRules } from './html-security-extended';
import { getCSSSecurityRules } from './css-security';
import { getJavaScriptSecurityRules } from './javascript-security';
import { getJavaScriptSecurityExtendedRules } from './javascript-security-extended';
import { getJavaScriptDebugRules } from './javascript-debug';
import { getJavaScriptDebugExtendedRules } from './javascript-debug-extended';
import { getCSharpSecurityRules } from './csharp-security';
import { getCSharpDebugRules } from './csharp-debug';
import { getAWSSecretRules } from './secrets-aws';
import { getTokenSecretRules } from './secrets-tokens';
import { getDatabaseSecretRules } from './secrets-database';
import { getPrivateKeySecretRules } from './secrets-keys';
import { getGenericSecretRules } from './secrets-generic';
/**
 * Get all available rules
 */
export function getAllRules() {
    return [
        ...getHTMLSecurityRules(),
        ...getHTMLSecurityExtendedRules(),
        ...getCSSSecurityRules(),
        ...getJavaScriptSecurityRules(),
        ...getJavaScriptSecurityExtendedRules(),
        ...getJavaScriptDebugRules(),
        ...getJavaScriptDebugExtendedRules(),
        ...getCSharpSecurityRules(),
        ...getCSharpDebugRules(),
        ...getAWSSecretRules(),
        ...getTokenSecretRules(),
        ...getDatabaseSecretRules(),
        ...getPrivateKeySecretRules(),
        ...getGenericSecretRules(),
    ];
}
/**
 * Get rules for a specific language
 */
export function getRulesForLanguage(language) {
    return getAllRules().filter(rule => rule.languages.includes(language));
}
/**
 * Get rules by category
 */
export function getRulesByCategory(category) {
    return getAllRules().filter(rule => rule.category === category);
}
/**
 * Get rules by severity
 */
export function getRulesBySeverity(severity) {
    return getAllRules().filter(rule => rule.severity === severity);
}
/**
 * Get a specific rule by ID
 */
export function getRuleById(ruleId) {
    return getAllRules().find(rule => rule.id === ruleId);
}
/**
 * Get enabled rules (by default, all are enabled)
 */
export function getEnabledRules() {
    return getAllRules().filter(rule => rule.enabled);
}
/**
 * Get summary statistics of all rules
 */
export function getRulesSummary() {
    const allRules = getAllRules();
    const summary = {
        total: allRules.length,
        byLanguage: {
            html: 0,
            css: 0,
            javascript: 0,
            typescript: 0,
            jsx: 0,
            tsx: 0,
            csharp: 0,
        },
        byCategory: {},
        bySeverity: {},
        byRuleId: {},
    };
    for (const rule of allRules) {
        // By rule ID (for quick lookup)
        summary.byRuleId[rule.id] = rule;
        // By category
        summary.byCategory[rule.category] = (summary.byCategory[rule.category] || 0) + 1;
        // By severity
        summary.bySeverity[rule.severity] = (summary.bySeverity[rule.severity] || 0) + 1;
        // By language
        for (const lang of rule.languages) {
            summary.byLanguage[lang]++;
        }
    }
    return summary;
}
/**
 * Log a summary of all available rules
 */
export function logRulesSummary() {
    const summary = getRulesSummary();
    console.log('📋 GitHub Code Review Assistant - Rules Summary');
    console.log('================================================');
    console.log(`Total Rules: ${summary.total}`);
    console.log('');
    console.log('By Category:');
    Object.entries(summary.byCategory).forEach(([category, count]) => {
        console.log(`  • ${category}: ${count}`);
    });
    console.log('');
    console.log('By Severity:');
    Object.entries(summary.bySeverity).forEach(([severity, count]) => {
        console.log(`  • ${severity}: ${count}`);
    });
    console.log('');
    console.log('By Language (cross-platform):');
    Object.entries(summary.byLanguage).forEach(([lang, count]) => {
        if (count > 0) {
            console.log(`  • ${lang}: ${count}`);
        }
    });
}
