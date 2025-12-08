import { Item } from '../interfaces/Item'

export class ItemCollection {
  private items: Item[] = []

  public add(item: Item): void {
    this.items.push(item)
  }

  public getItems(): Item[] {
    return this.items
  }

  public toPayload(): Record<string, any>[] {
    return this.items.map((item) => item.toPayload())
  }
}
