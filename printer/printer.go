package printer

import "os"

type Printer interface {
	Print(data []Symbol) error
	SendCommand(command Command) error
}

type TerminalPrinter struct {
}

func (p *TerminalPrinter) Print(data []Symbol) error {
	for _, symbol := range data {
		_, err := os.Stdout.Write([]byte(string(symbol)))
		if err != nil {
			return err
		}
	}
	return nil
}

func (p *TerminalPrinter) SendCommand(command Command) error {
	_, err := os.Stdout.Write([]byte(string(command)))
	if err != nil {
		return err
	}
	return nil
}