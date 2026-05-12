import { nextId, rules, stores, userId } from "@/services/mock-db";
import type { Rule } from "@/types";

function getRulesForStore(storeId: string): Rule[] {
  return rules.filter((rule) => rule.storeId === storeId);
}

function createRule(storeId: string, data: Omit<Rule, "id" | "storeId">): Rule {
  const rule: Rule = {
    ...data,
    id: nextId("rule"),
    storeId,
  };
  rules.push(rule);
  return rule;
}

function updateRule(ruleId: string, data: Partial<Omit<Rule, "id" | "storeId">>): Rule | undefined {
  const rule = rules.find((item) => item.id === ruleId);
  if (!rule) return undefined;
  Object.assign(rule, data);
  return rule;
}

function deleteRule(ruleId: string): boolean {
  const index = rules.findIndex((item) => item.id === ruleId);
  if (index === -1) return false;
  rules.splice(index, 1);
  return true;
}

function getRulesForUser() {
  return rules.filter((rule) => stores.some((store) => store.id === rule.storeId && store.userId === userId));
}

export { getRulesForStore, createRule, updateRule, deleteRule, getRulesForUser };
