/**
 * The carbon skeleton of an isomer as a tree, read from its adjacency list
 * (see moleculeGraph.ts), and the chains through it.
 */
import type { Adjacency } from '../moleculeGraph.ts'

export interface Tree {
  /** Carbon neighbours of each vertex, each listed once; empty for a left-out vertex */
  readonly neighbors: readonly (readonly number[])[]
  /** The carbons, i.e. every vertex that is not left out */
  readonly vertices: readonly number[]
}

/** The tree of carbons: every vertex except `leftOut` (the O, N or Cl of the group). */
export function carbonTree(adjacency: Adjacency, leftOut: readonly number[] = []): Tree {
  const skip = new Set(leftOut)
  const vertices = adjacency.map((_, v) => v).filter((v) => !skip.has(v))
  const neighbors = adjacency.map((list, v) =>
    skip.has(v) ? [] : [...new Set(list)].filter((w) => !skip.has(w)),
  )
  return { neighbors, vertices }
}

/** 1, 2 or 3: how many times `b` is listed as a neighbour of `a`. */
export function bondOrder(adjacency: Adjacency, a: number, b: number): number {
  return adjacency[a].filter((w) => w === b).length
}

/** Vertices reached from `root` without passing through `cut` (use -1 for none). */
export function component(tree: Tree, root: number, cut: number): number[] {
  const seen = new Set([root])
  const stack = [root]
  while (stack.length > 0) {
    const v = stack.pop()!
    for (const w of tree.neighbors[v]) {
      if (w !== cut && !seen.has(w)) {
        seen.add(w)
        stack.push(w)
      }
    }
  }
  return [...seen]
}

/**
 * Every chain of `vertices` (a connected part of the tree) that runs from one end
 * atom to another, in both directions; chain[0] gets locant 1. A longest chain
 * always ends at end atoms, so no other chains are needed.
 */
export function endToEndChains(tree: Tree, vertices: readonly number[]): number[][] {
  if (vertices.length === 1) return [[vertices[0]]]
  const inside = new Set(vertices)
  const degree = (v: number) => tree.neighbors[v].filter((w) => inside.has(w)).length
  const ends = vertices.filter((v) => degree(v) === 1)

  const chains: number[][] = []
  for (const start of ends) {
    // Walk back from every other end along the paths found from `start`
    const parent = new Map<number, number>([[start, -1]])
    const queue = [start]
    for (let i = 0; i < queue.length; i++) {
      for (const w of tree.neighbors[queue[i]]) {
        if (inside.has(w) && !parent.has(w)) {
          parent.set(w, queue[i])
          queue.push(w)
        }
      }
    }
    for (const end of ends) {
      if (end === start) continue
      const chain: number[] = []
      for (let v = end; v !== -1; v = parent.get(v)!) chain.push(v)
      chains.push(chain.reverse())
    }
  }
  return chains
}
