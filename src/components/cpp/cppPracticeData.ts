import {PracticeProblem} from '../common/types';

export const cppPracticeProblems: PracticeProblem[] = [
  {
    id: 1,
    title: 'Hello World in C++',
    description:
      'Write a C++ program that prints "Hello, World!" to standard output.',
    difficulty: 'easy',
    category: 'basics',
    solution:
      '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}',
    explanation:
      '#include <iostream> provides cout for console output, and main() is the entry point returning 0 on success.',
  },
  {
    id: 2,
    title: 'Swap Two Numbers Using References',
    description:
      'Write a function that swaps two integers using pass-by-reference.',
    difficulty: 'easy',
    category: 'functions',
    solution:
      '#include <iostream>\nusing namespace std;\n\nvoid swapValues(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int x = 10, y = 20;\n    swapValues(x, y);\n    cout << x << " " << y << endl;\n    return 0;\n}',
    explanation:
      'Reference parameters (int &a, int &b) alias the caller variables so modifications affect x and y directly.',
  },
  {
    id: 3,
    title: 'Class for Rectangle Area & Perimeter',
    description:
      'Create a Rectangle class with width, height, and methods to compute area and perimeter.',
    difficulty: 'easy',
    category: 'oop',
    solution:
      '#include <iostream>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double width, height;\npublic:\n    Rectangle(double w, double h) : width(w), height(h) {}\n    double area() const { return width * height; }\n    double perimeter() const { return 2 * (width + height); }\n};\n\nint main() {\n    Rectangle r(5, 3);\n    cout << "Area: " << r.area() << ", Perimeter: " << r.perimeter() << endl;\n    return 0;\n}',
    explanation:
      'Encapsulates dimensions as private members, initializes them via a constructor initializer list, and exposes const member functions.',
  },
  {
    id: 4,
    title: 'Sort and Deduplicate a Vector (STL)',
    description:
      'Use std::vector and STL algorithms to sort numbers and remove duplicates.',
    difficulty: 'medium',
    category: 'stl',
    solution:
      '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 2, 8, 2, 5, 1};\n    sort(nums.begin(), nums.end());\n    nums.erase(unique(nums.begin(), nums.end()), nums.end());\n    for (int n : nums) {\n        cout << n << " ";\n    }\n    return 0;\n}',
    explanation:
      'std::sort orders elements first so std::unique can compact consecutive duplicates to the front, and erase() trims the tail.',
  },
  {
    id: 5,
    title: 'Polymorphic Shape Hierarchy',
    description:
      'Demonstrate runtime polymorphism using a virtual draw() method and base class pointer.',
    difficulty: 'medium',
    category: 'oop',
    solution:
      '#include <iostream>\n#include <memory>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual void draw() const = 0;\n    virtual ~Shape() = default;\n};\n\nclass Circle : public Shape {\npublic:\n    void draw() const override { cout << "Drawing Circle" << endl; }\n};\n\nint main() {\n    unique_ptr<Shape> shape = make_unique<Circle>();\n    shape->draw();\n    return 0;\n}',
    explanation:
      'A pure virtual function makes Shape abstract, virtual destructor ensures safe cleanup, and unique_ptr manages memory automatically.',
  },
  {
    id: 6,
    title: 'Word Frequency Counter with std::map',
    description: 'Count the frequency of each word in a list using std::map.',
    difficulty: 'hard',
    category: 'stl',
    solution:
      '#include <iostream>\n#include <map>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    vector<string> words = {"cpp", "stl", "cpp", "oop", "stl", "cpp"};\n    map<string, int> freq;\n    for (const auto &w : words) {\n        freq[w]++;\n    }\n    for (const auto &[word, count] : freq) {\n        cout << word << ": " << count << endl;\n    }\n    return 0;\n}',
    explanation:
      'std::map stores sorted key-value pairs; operator[] default-initializes missing counts to 0 before incrementing.',
  },
  {
    id: 7,
    title: 'Find a value with binary search',
    description:
      'Search the sorted list 1, 3, 7, 9 for 7. Print its zero-based index or a message if it is missing.',
    category: 'algorithms',
    difficulty: 'medium',
    solution:
      '#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> ids{1, 3, 7, 9};\n    int target = 7;\n    auto it = std::lower_bound(ids.begin(), ids.end(), target);\n    if (it != ids.end() && *it == target) {\n        std::cout << it - ids.begin();\n    } else {\n        std::cout << "Missing";\n    }\n}',
    explanation:
      'lower_bound locates the first value at least as large as the target. Check the end iterator before reading the value. Subtracting the first iterator gives index 2.',
  },
  {
    id: 8,
    title: 'Write a reusable sum function',
    description:
      'Use one function template to add up a vector of integers and a vector of doubles. An empty vector should return zero.',
    category: 'templates',
    difficulty: 'medium',
    solution:
      '#include <iostream>\n#include <numeric>\n#include <vector>\n\ntemplate<typename T>\nT sum(const std::vector<T>& values) {\n    return std::accumulate(values.begin(), values.end(), T{});\n}\n\nint main() {\n    std::cout << sum(std::vector<int>{2, 3, 7}) << " ";\n    std::cout << sum(std::vector<double>{1.5, 2.75});\n}',
    explanation:
      'T{} initializes the accumulator in the element type. This gives 12 and 4.25. Using the integer literal 0 as the initial value would lose the fractional parts.',
  },
  {
    id: 9,
    title: 'Check balanced brackets',
    description:
      'Read a line containing parentheses, brackets and braces. Ignore other characters. Print whether the brackets are correctly nested.',
    category: 'data structures',
    difficulty: 'hard',
    solution:
      "#include <iostream>\n#include <stack>\n#include <string>\n\nbool balanced(const std::string& line) {\n    std::stack<char> expected;\n    for (char c : line) {\n        if (c == '(') expected.push(')');\n        else if (c == '[') expected.push(']');\n        else if (c == '{') expected.push('}');\n        else if (c == ')' || c == ']' || c == '}') {\n            if (expected.empty() || expected.top() != c) return false;\n            expected.pop();\n        }\n    }\n    return expected.empty();\n}\n\nint main() {\n    std::string line;\n    if (std::getline(std::cin, line)) {\n        std::cout << (balanced(line) ? \"Balanced\" : \"Unbalanced\");\n    }\n}",
    explanation:
      'Each opening bracket pushes its expected closing character. The last one pushed must be the first one matched. The final check catches leftover openings. This takes linear time.',
  },
  {
    id: 10,
    title: 'Merge overlapping time slots',
    description:
      'Merge the intervals [5, 7], [1, 3], [2, 4] and [7, 9]. Treat touching intervals as overlapping. Print each resulting range.',
    category: 'algorithms',
    difficulty: 'hard',
    solution:
      '#include <algorithm>\n#include <iostream>\n#include <utility>\n#include <vector>\n\nint main() {\n    using Slot = std::pair<int, int>;\n    std::vector<Slot> slots{{5, 7}, {1, 3}, {2, 4}, {7, 9}};\n    std::sort(slots.begin(), slots.end());\n    std::vector<Slot> result;\n    for (const auto& slot : slots) {\n        if (result.empty() || slot.first > result.back().second) {\n            result.push_back(slot);\n        } else {\n            auto& end = result.back().second;\n            end = std::max(end, slot.second);\n        }\n    }\n    for (const auto& slot : result) {\n        std::cout << slot.first << "-" << slot.second << " ";\n    }\n}',
    explanation:
      'Sorting by start time means only the most recent range can overlap the next interval. Keeping the larger end also handles a fully contained interval. The output is 1-4 5-9.',
  },
];
