"use client"

import { useState, useEffect } from "react"
import { Check, ChevronDown } from "lucide-react"
import { Button } from "./button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Option {
  id: string
  label: string
}

interface DropdownCheckboxMenuProps {
  label: string
  options: Option[]
  defaultSelected?: string[]
  onSelectionChange?: (selectedItems: string[]) => void
  className?: string
}

export function DropdownCheckboxMenu({
  label,
  options,
  defaultSelected = [],
  onSelectionChange,
  className,
}: DropdownCheckboxMenuProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>(defaultSelected)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    onSelectionChange?.(selectedItems)
  }, [selectedItems, onSelectionChange])

  const handleItemToggle = (itemId: string) => {
    setSelectedItems((prev) => {
      if (prev.includes(itemId)) {
        return prev.filter((id) => id !== itemId)
      } else {
        return [...prev, itemId]
      }
    })
  }

  const handleSelectAll = () => {
    if (selectedItems.length === options.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(options.map((option) => option.id))
    }
  }

  return (
    <div className={className}>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full justify-between font-normal">
            {selectedItems.length > 0 ? `${label} (${selectedItems.length})` : label}
            <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[200px] p-2" align="start" onCloseAutoFocus={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 px-2 py-1.5">
              <Checkbox
                id="select-all"
                checked={selectedItems.length > 0 && selectedItems.length === options.length}
                onCheckedChange={handleSelectAll}
              />
              <label htmlFor="select-all" className="text-sm font-medium cursor-pointer flex-grow">
                Select All
              </label>
            </div>
            <div className="h-px bg-muted my-1" />
            <div className="max-h-[200px] overflow-y-auto">
              {options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center space-x-2 px-2 py-1.5 hover:bg-muted/50 rounded-sm cursor-pointer"
                  onClick={() => handleItemToggle(option.id)}
                >
                  <Checkbox
                    id={`option-${option.id}`}
                    checked={selectedItems.includes(option.id)}
                    onCheckedChange={() => handleItemToggle(option.id)}
                  />
                  <label htmlFor={`option-${option.id}`} className="text-sm flex-grow cursor-pointer">
                    {option.label}
                  </label>
                  {selectedItems.includes(option.id) && <Check className="h-4 w-4 text-primary" />}
                </div>
              ))}
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
      {selectedItems.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {selectedItems.map((itemId) => {
            const option = options.find((opt) => opt.id === itemId)
            return (
              option && (
                <div
                  key={itemId}
                  className="inline-flex items-center bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full"
                >
                  {option.label}
                </div>
              )
            )
          })}
        </div>
      )}
    </div>
  )
}

