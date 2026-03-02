package printer

type Symbol string
type Command string

const (
	Block Symbol = "█"
	Block25 Symbol = "▀"
	Block50 Symbol = "▄"
	Block75 Symbol = "▌"
	Block100 Symbol = "▐"
	NewLine Symbol = "\n"
)

const (
	ClearScreen Command = "\x1b[2J\x1b[H"
	MoveCursor Command = "\x1b[%d;%dH"
	HideCursor Command = "\x1b[?25l"
	ShowCursor Command = "\x1b[?25h"
	SaveCursor Command = "\x1b[s"
	RestoreCursor Command = "\x1b[u"
	ScrollUp Command = "\x1b[%dA"
	ScrollDown Command = "\x1b[%dB"
	ScrollLeft Command = "\x1b[%dC"
	ScrollRight Command = "\x1b[%dD"
	EnterAltScreen Command = "\x1b[?1049h"
	ExitAltScreen Command = "\x1b[?1049l"
)