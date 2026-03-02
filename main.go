package main

import (
	"joshuasilva414/tui-charts/printer"
)

func main() {
	tp := printer.TerminalPrinter{}

	tp.SendCommand(printer.ClearScreen)
	tp.Print([]printer.Symbol{printer.Block, printer.Block25, printer.Block50, printer.Block75, printer.Block100, printer.NewLine})
}
