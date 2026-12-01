import { globSync } from "node:fs"
import { fileURLToPath } from "node:url"
import * as library from "@teal-ink/vue"
import { families } from "../src/examples/families"
import { exampleName } from "../src/utils/example-name"

const componentName = /^(N[A-Z]|NxButton|Ti[A-Z])/
const components = Object.entries(library)
  .filter(
    ([name, value]) =>
      componentName.test(name) &&
      (typeof value === "function" ||
        (typeof value === "object" && value !== null && ("setup" in value || "render" in value))),
  )
  .map(([name]) => name)
const examples = globSync("*/*.example.vue", {
  cwd: fileURLToPath(new URL("../src/examples/", import.meta.url)),
}).map(exampleName)
const covered = [...examples, ...examples.flatMap((name) => families[name] ?? [])]
const problems = [
  ...components.filter((name) => !covered.includes(name)).map((name) => `${name} has no example`),
  ...covered.filter((name) => !components.includes(name)).map((name) => `${name} is not an exported component`),
  ...covered
    .filter((name, index) => covered.indexOf(name) !== index)
    .map((name) => `${name} is covered by more than one example`),
  ...Object.keys(families)
    .filter((name) => !examples.includes(name))
    .map((name) => `families.${name} has no ${name}.example.vue`),
]
if (problems.length) throw new Error(`Example coverage is broken:\n${problems.join("\n")}`)
console.log(`${examples.length} examples cover all ${components.length} exported components`)
