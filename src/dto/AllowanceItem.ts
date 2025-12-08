import { EcPayError } from '../errors/EcPayError'
import { Item } from '../interfaces/Item'

export class AllowanceItem implements Item {
  private itemName: string
  private itemCount: number
  private itemWord: string
  private itemPrice: number
  private itemAmount: number
  private taxType: string
  private itemTax?: number

  constructor(
    itemName: string,
    itemCount: number,
    itemWord: string,
    itemPrice: number,
    itemAmount: number,
    taxType: string = '1',
    itemTax?: number
  ) {
    this.itemName = this.validateItemName(itemName)
    this.itemCount = this.validateItemCount(itemCount)
    this.itemWord = this.validateItemWord(itemWord)
    this.itemPrice = itemPrice
    this.itemAmount = itemAmount
    this.taxType = this.validateTaxType(taxType)
    this.itemTax = itemTax
  }

  private validateItemName(name: string): string {
    const trimmed = name.trim()
    if (!trimmed) throw new EcPayError('ItemName cannot be empty.')
    if (trimmed.length > 256) throw new EcPayError('ItemName cannot exceed 256 characters.')
    return trimmed
  }

  private validateItemCount(count: number): number {
    if (count <= 0) throw new EcPayError('ItemCount must be greater than 0.')
    return count
  }

  private validateItemWord(word: string): string {
    const trimmed = word.trim()
    if (!trimmed) throw new EcPayError('ItemWord cannot be empty.')
    if (trimmed.length > 6) throw new EcPayError('ItemWord cannot exceed 6 characters.')
    return trimmed
  }

  private validateTaxType(type: string): string {
    const validTypes = ['1', '2', '3']
    if (!validTypes.includes(type)) {
      throw new EcPayError('TaxType must be 1 (Taxable), 2 (ZeroTax), or 3 (TaxFree).')
    }
    return type
  }

  public toPayload(): Record<string, any> {
    const payload: Record<string, any> = {
      ItemName: this.itemName,
      ItemCount: this.itemCount,
      ItemWord: this.itemWord,
      ItemPrice: this.itemPrice,
      ItemAmount: this.itemAmount,
      TaxType: this.taxType,
    }

    if (this.itemTax !== undefined) {
      payload.ItemTax = this.itemTax
    }

    return payload
  }
}
