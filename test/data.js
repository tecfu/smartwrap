module.exports = [
  {
    "input": "特abc制",
    "width": 1,
    "trim": true,
    "minWidth": 1,
    "output": "�\na\nb\nc\n�"
  },
  {
    "input": "😀test",
    "width": 1,
    "trim": true,
    "minWidth": 1,
    "output": "�\nt\ne\ns\nt"
  },
  {
    "input": "aaa bbb ccc",
    "width": 1,
    "trim": true,
    "minWidth": 1,
    "output": "a\na\na\nb\nb\nb\nc\nc\nc"
  },
  {
    "input": "2.0",
    "width": 1,
    "minWidth": 1,
    "output": "2\n.\n0"
  },
  {
    "input": 2.1,
    "width": 1,
    "minWidth": 1,
    "output": "2\n.\n1"
  },
  {
    "input": "2.0",
    "width": 2,
    "output": "2.\n0"
  },
  {
    "input": 2.1,
    "width": 2,
    "output": "2.\n1"
  },
  {
    "input": "宽字符",
    "width": 0,
    "output": "宽\n字\n符"
  },
  {
    "input": "宽字符",
    "width": 1,
    "output": "宽\n字\n符"
  },
  {
    "input": "宽字符",
    "width": 2,
    "output": "宽\n字\n符"
  },
  {
    "input": "宽字符",
    "width": 4,
    "output": "宽字\n符"
  },
  {
    "input": "宽字符",
    "paddingLeft": 2,
    "width": 6,
    "output": "  \n  宽字\n  符"
  },
  {
    "input": "breakthislonginput",
    "width": 0,
    "output": "br\nea\nkt\nhi\nsl\non\ngi\nnp\nut"
  },
  {
    "input": "breakthislonginput",
    "minWidth": 1,
    "width": 1,
    "output": "b\nr\ne\na\nk\nt\nh\ni\ns\nl\no\nn\ng\ni\nn\np\nu\nt"
  },
  {
    "input": "breakthislonginput",
    "width": 2,
    "output": "br\nea\nkt\nhi\nsl\non\ngi\nnp\nut"
  },
  {
    "input": "breakthislonginput",
    "paddingLeft": 1,
    "width": 4,
    "output": " \n bre\n akt\n his\n lon\n gin\n put"
  },
  {
    "input": "breakthislonginput",
    "width": 6,
    "output": "breakt\nhislon\nginput"
  },
  {
    "input": "breakthislonginput",
    "width": 19,
    "output": "breakthislonginput"
  },
  {
    "input": "éclair",
    "width": 6,
    "output": "éclair"
  },
  {
    "input": "👨‍👩‍👧",
    "width": 6,
    "output": "👨‍👩‍👧"
  },
  {
    "input": "🇺🇸",
    "width": 2,
    "output": "🇺🇸"
  },
  {
    "input": "❤️",
    "width": 1,
    "output": "❤️"
  },
  {
    "input": "LordPablo⚡️",
    // U+26A1+U+FE0F is 2 cells under breakword's width policy (wcwidth 1.x said 1)
    "width": 10,
    "output": "LordPablo\n⚡️"
  },
  {
    "input": "☺️ ☺️",
    "width": 2,
    "output": "☺️\n☺️"
  },
  {
    "input": "And its corresponding longer value",
    "width": 19,
    "output": "And its\ncorresponding\nlonger value"
  },
  {
    "input": "The use of the secure-rm CLI is deprecated.\nMigrate over -> secure-rm-cli. Run:\nnpm un secure-rm -g\nnpm i secure-rm-cli -g",
    "width": 50,
    "output": "The use of the secure-rm CLI is deprecated.\nMigrate over -> secure-rm-cli. Run:\nnpm un secure-rm -g\nnpm i secure-rm-cli -g"
  },
  {
    "input": "苹果片",
    "width": 5,
    "output": "苹果\n片"
  },
  {
    "input": "break at word",
    "width": 10,
    "minWidth": 1,
    "output": "break at\nword"
  },
  {
    "input": "break at word",
    "width": 10,
    "minWidth": 1,
    "output": "break at w\nord",
    "breakword": true
  },
  // ANSI codes + astral characters (UTF-16 surrogate pairs): nothing may be cut from the end
  {
    "input": "\x1b[32mok\x1b[39m 👍 all tests passed",
    "width": 40,
    "output": "\x1b[32mok\x1b[39m 👍 all tests passed"
  },
  {
    "input": "🚀 \x1b[1mDeploy\x1b[22m finished",
    "width": 40,
    "output": "🚀 \x1b[1mDeploy\x1b[22m finished"
  },
  {
    "input": "a\x1b[31mb😀",
    "width": 10,
    "output": "a\x1b[31mb😀"
  },
  {
    "input": "𝒳\x1b[1mabc",
    "width": 20,
    "output": "𝒳\x1b[1mabc"
  },
  {
    "input": "😀🚀\x1b[1mabc",
    "width": 20,
    "output": "😀🚀\x1b[1mabc"
  },
  {
    "input": "\x1b[32mabc😀\x1b[39m",
    "width": 20,
    "output": "\x1b[32mabc😀\x1b[39m"
  }
]
