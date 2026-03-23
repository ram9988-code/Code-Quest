export const challenges = {
  javascript: {
    level1: {
      title: '🎯 JS Level 1: Hello World',
      desc: 'Print Hello World to advance!',
      starter: `function main() {\n    // Write code here\n}`,
      hint: 'Use console.log()',
      solution: 'console.log',
      xp: 20
    },
    level2: {
      title: '🎯 JS Level 2: Sum Function',
      desc: 'Write a function that returns the sum of two numbers.',
      starter: `const sum = (a, b) => {\n    // Write code here\n}`,
      hint: 'return a + b',
      solution: 'return a + b',
      xp: 40
    }
  },
  python: {
    level1: {
      title: '🎯 Python Level 1: Hello World',
      desc: 'Print Hello World to advance!',
      starter: `def main():\n    # Write code here\n    pass`,
      hint: 'Use print()',
      solution: 'print',
      xp: 20
    },
    level2: {
      title: '🎯 Python Level 2: List Slicing',
      desc: 'Return the first 3 elements of the list.',
      starter: `def get_first_three(items):\n    # Write code here\n    pass`,
      hint: 'Use items[:3]',
      solution: '[:3]',
      xp: 40
    }
  },
  html: {
    level1: {
      title: '🎯 HTML Level 1: Heading',
      desc: 'Create an H1 tag with "Hello".',
      starter: `<!-- Write code here -->`,
      hint: '<h1>...</h1>',
      solution: '<h1>',
      xp: 20
    }
  },
  java: {
    level1: {
      title: '🎯 Java Level 1: Print line',
      desc: 'Print "Java" to continue.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        // Code here\n    }\n}`,
      hint: 'System.out.println',
      solution: 'System.out.println',
      xp: 25
    }
  },
  cpp: {
    level1: {
      title: '🎯 C++ Level 1: Output',
      desc: 'Write code to output "C++".',
      starter: `#include <iostream>\n\nint main() {\n    // Code here\n    return 0;\n}`,
      hint: 'std::cout',
      solution: 'std::cout',
      xp: 30
    }
  },
  go: {
    level1: {
      title: '🎯 Go Level 1: Print',
      desc: 'Print "Go" to continue.',
      starter: `package main\nimport "fmt"\n\nfunc main() {\n    // Code here\n}`,
      hint: 'fmt.Println',
      solution: 'fmt.Println',
      xp: 25
    }
  }
};
