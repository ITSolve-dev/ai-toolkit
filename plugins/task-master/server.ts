import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { Plugin, Skill } from "@opencode/plugin"
import { parse } from "yaml"

const skills = [
  "ask",
  "board",
  "decompose",
  "estimate",
  "init",
  "review-period",
  "schedule",
  "tend-board",
  "triage",
  "visualize",
]

export async function register(ctx: Pick<Plugin.Context, "skill">) {
  const definitions = await Promise.all(skills.map(async (id) => {
    const path = fileURLToPath(new URL(`./skills/${id}/SKILL.md`, import.meta.url))
    const source = await readFile(path, "utf8")
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
    if (!match) throw new Error(`Missing YAML frontmatter: ${path}`)
    const [, frontmatter, content] = match
    const { name, description } = parse(frontmatter) ?? {}
    if (typeof name !== "string" || typeof description !== "string") {
      throw new Error(`Expected name and description in ${path}`)
    }
    return {
      id: Skill.ID.make(`task-master-${id}`),
      name: Skill.Name.make(name),
      description,
      path: Skill.Info.fields.path.make(path),
      content,
    }
  }))
  await ctx.skill.transform((editor) => {
    for (const skill of definitions) {
      if (!editor.get(skill.id)) editor.add(skill)
    }
  })
}

export default Plugin.define({ id: "itsolve.task-master", setup: register })
