export const lessonData = {
  python: [
    {
      title: "Variables and Types",
      duration: "5 mins",
      theory: "<p>Variables are used to store data in Python. You don't need to declare their type explicitly.</p>",
      code: "name = \"Hero\"\nage = 25\nprint(name, age)",
      output: "Hero 25",
      video: "kqtD5dpn9C8"
    },
    {
      title: "Lists and Loops",
      duration: "8 mins",
      theory: "<p>Lists are used to store multiple items in a single variable. Loops allow you to iterate over them.</p>",
      code: "fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)",
      output: "apple\nbanana\ncherry",
      video: ""
    },
    {
      title: "Functions & Scoping",
      duration: "10 mins",
      theory: "<p>Functions are blocks of code that run only when called. Scoping defines where variables are accessible.</p>",
      code: "def greet(name):\n    return f\"Hello {name}!\"\n\nprint(greet(\"Coder\"))",
      output: "Hello Coder!",
      video: ""
    }
  ],
  javascript: [
    {
      title: "Welcome to JS",
      duration: "3 mins",
      theory: "<p>JavaScript is the language of the web. It's used to make pages interactive.</p>",
      code: "console.log(\"Hello Code Quest!\");",
      output: "Hello Code Quest!",
      video: "W6NZfCO5SIk"
    },
    {
      title: "ES6 Arrow Functions",
      duration: "6 mins",
      theory: "<p>Arrow functions provide a shorthand for writing functions in modern JS.</p>",
      code: "const add = (a, b) => a + b;\nconsole.log(add(5, 3));",
      output: "8",
      video: ""
    },
    {
      title: "Async/Await & Promises",
      duration: "12 mins",
      theory: "<p>Handle asynchronous operations gracefully using async/await syntax.</p>",
      code: "async function fetchUser() {\n    const user = await Promise.resolve({ name: 'Admin' });\n    console.log(user.name);\n}\nfetchUser();",
      output: "Admin",
      video: ""
    }
  ],
  html: [
    {
      title: "HTML Structure",
      duration: "4 mins",
      theory: "<p>The structure of a webpage is defined by HTML tags like &lt;html&gt;, &lt;body&gt;, and &lt;head&gt;.</p>",
      code: "<html>\n  <body>\n    <h1>Hello World</h1>\n  </body>\n</html>",
      output: "Rendered HTML",
      video: "UB1O30zL-Pk"
    },
    {
      title: "Forms and Inputs",
      duration: "7 mins",
      theory: "<p>Collect user data using &lt;form&gt;, &lt;input&gt;, and &lt;button&gt; elements.</p>",
      code: "<form>\n  <input type=\"text\" placeholder=\"Enter Name\">\n  <button type=\"submit\">Submit</button>\n</form>",
      output: "Interactive Form",
      video: ""
    }
  ],
  java: [
    {
      title: "Classes and Objects",
      duration: "10 mins",
      theory: "<p>Java is an object-oriented language. Everything revolves around classes and objects.</p>",
      code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java Quest Started!\");\n    }\n}",
      output: "Java Quest Started!",
      video: ""
    },
    {
      title: "Inheritance",
      duration: "15 mins",
      theory: "<p>Java allows classes to inherit properties and methods from other classes.</p>",
      code: "class Animal {\n    void eat() { System.out.println(\"eating...\"); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println(\"barking...\"); }\n}",
      output: "Compiled Dog class",
      video: ""
    }
  ],
  cpp: [
    {
      title: "Pointers & Memory",
      duration: "12 mins",
      theory: "<p>C++ gives you direct control over memory using pointers.</p>",
      code: "int val = 20;\nint* ptr = &val;\nstd::cout << *ptr << std::endl;",
      output: "20",
      video: ""
    },
    {
      title: "STL Containers",
      duration: "10 mins",
      theory: "<p>The Standard Template Library (STL) provides powerful data structures like vectors and maps.</p>",
      code: "#include <vector>\nstd::vector<int> v = {1, 2, 3};\nfor(int i : v) std::cout << i << \" \";",
      output: "1 2 3",
      video: ""
    }
  ],
  go: [
    {
      title: "Goroutines & Concurrency",
      duration: "8 mins",
      theory: "<p>Go is famous for its simple but powerful concurrency model using Goroutines.</p>",
      code: "package main\nimport \"fmt\"\nfunc main() {\n    go fmt.Println(\"Running in background\")\n    fmt.Println(\"Running in main\")\n}",
      output: "Running in main\nRunning in background",
      video: ""
    },
    {
      title: "Structs and Interfaces",
      duration: "7 mins",
      theory: "<p>Go uses structs to group data and interfaces to define behaviors.</p>",
      code: "type User struct {\n    Name string\n}\n\nfunc (u User) Greet() {\n    fmt.Printf(\"Hi, I'm %s\\n\", u.Name)\n}",
      output: "Hi, I'm ...",
      video: ""
    }
  ]
};
