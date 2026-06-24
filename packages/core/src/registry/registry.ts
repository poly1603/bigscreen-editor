import type { MaterialDefinition, MaterialCategory } from '../types'

class MaterialRegistry {
  private materials = new Map<string, MaterialDefinition>()

  register(material: MaterialDefinition): void {
    if (this.materials.has(material.type)) {
      console.warn(`[Bigscreen] Material "${material.type}" already registered, overwriting.`)
    }
    this.materials.set(material.type, material)
  }

  registerMany(materials: MaterialDefinition[]): void {
    materials.forEach(m => this.register(m))
  }

  get(type: string): MaterialDefinition | undefined {
    return this.materials.get(type)
  }

  getAll(): MaterialDefinition[] {
    return Array.from(this.materials.values())
  }

  getByCategory(category: MaterialCategory): MaterialDefinition[] {
    return this.getAll().filter(m => m.category === category)
  }

  getCategories(): MaterialCategory[] {
    const cats = new Set(this.getAll().map(m => m.category))
    return Array.from(cats)
  }

  search(keyword: string): MaterialDefinition[] {
    const kw = keyword.toLowerCase()
    return this.getAll().filter(
      m => m.name.toLowerCase().includes(kw) || m.type.toLowerCase().includes(kw)
    )
  }

  has(type: string): boolean {
    return this.materials.has(type)
  }

  clear(): void {
    this.materials.clear()
  }
}

export const materialRegistry = new MaterialRegistry()
