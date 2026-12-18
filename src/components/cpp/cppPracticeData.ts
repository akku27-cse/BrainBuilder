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

  {
    id: 11,
    title: 'Split a duration',
    description: 'Convert 137 minutes into whole hours and leftover minutes.',
    difficulty: 'easy',
    category: 'numbers',
    solution:
      '#include <iostream>\n\nint main() {\n    int minutes = 137;\n    std::cout << minutes / 60 << " h " << minutes % 60 << " m\\n";\n}',
    explanation:
      'Integer division counts full hours. The remainder gives the 17 minutes left after two full hours.',
  },
  {
    id: 12,
    title: 'Choose a ticket price',
    description:
      'Charge 5 for ages below 12, 6 for ages 65 or older and 10 otherwise. Print the price for a 70-year-old.',
    difficulty: 'easy',
    category: 'conditions',
    solution:
      "#include <iostream>\n\nint main() {\n    int age = 70;\n    int price;\n    if (age < 12) price = 5;\n    else if (age >= 65) price = 6;\n    else price = 10;\n    std::cout << price << '\\n';\n}",
    explanation:
      'The first satisfied branch decides the price. Age 70 reaches the second comparison.',
  },
  {
    id: 13,
    title: 'Check a leap year',
    description: 'Determine whether 1900 is a leap year under Gregorian rules.',
    difficulty: 'easy',
    category: 'conditions',
    solution:
      '#include <iostream>\n\nint main() {\n    int y = 1900;\n    bool leap = y % 400 == 0 || (y % 4 == 0 && y % 100 != 0);\n    std::cout << (leap ? "Leap" : "Common") << \'\\n\';\n}',
    explanation:
      'A year divisible by 100 needs the stronger divisibility-by-400 rule. This excludes 1900 but accepts 2000.',
  },
  {
    id: 14,
    title: 'Digit sum',
    description: 'Sum the digits of 5082 using only integer arithmetic.',
    difficulty: 'easy',
    category: 'loops',
    solution:
      "#include <iostream>\n\nint main() {\n    int n = 5082, sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    std::cout << sum << '\\n';\n}",
    explanation:
      'Taking the remainder extracts one digit. Dividing by ten removes it. The sum is 15.',
  },
  {
    id: 15,
    title: 'First Fibonacci numbers',
    description:
      'Print the first ten terms of the Fibonacci sequence beginning with zero and one.',
    difficulty: 'easy',
    category: 'loops',
    solution:
      "#include <iostream>\n\nint main() {\n    int a = 0, b = 1;\n    for (int i = 0; i < 10; ++i) {\n        std::cout << a << ' ';\n        int next = a + b;\n        a = b;\n        b = next;\n    }\n}",
    explanation:
      'Save the next term before advancing the current pair. Only two terms carry over to the next iteration.',
  },
  {
    id: 16,
    title: 'Factorial by iteration',
    description:
      'Compute 8 factorial with a loop. Use a type that can represent the result.',
    difficulty: 'easy',
    category: 'loops',
    solution:
      "#include <iostream>\n\nint main() {\n    unsigned long long product = 1;\n    for (int n = 2; n <= 8; ++n) product *= n;\n    std::cout << product << '\\n';\n}",
    explanation:
      'Start with the multiplicative identity 1. Each step multiplies by the next positive integer. For 8 the product is 40320.',
  },
  {
    id: 17,
    title: 'Right-aligned stars',
    description:
      'Print five rows of stars, starting with one and ending with five. Align their right edges.',
    difficulty: 'easy',
    category: 'patterns',
    solution:
      "#include <iostream>\n#include <string>\n\nint main() {\n    for (int row = 1; row <= 5; ++row) {\n        std::cout << std::string(5 - row, ' ')\n                  << std::string(row, '*') << '\\n';\n    }\n}",
    explanation:
      'The number of leading spaces decreases as the number of stars increases. Each row is five characters wide.',
  },
  {
    id: 18,
    title: 'Floyd’s triangle',
    description:
      'Print four rows of consecutive integers. Start at one and increase each row’s length by one.',
    difficulty: 'easy',
    category: 'patterns',
    solution:
      "#include <iostream>\n\nint main() {\n    int value = 1;\n    for (int row = 1; row <= 4; ++row) {\n        for (int col = 0; col < row; ++col)\n            std::cout << value++ << ' ';\n        std::cout << '\\n';\n    }\n}",
    explanation:
      'Keep the next value outside both loops so it continues across line breaks. The last row contains 7 through 10.',
  },
  {
    id: 19,
    title: 'Count lowercase vowels',
    description: 'Count the lowercase English vowels in the word education.',
    difficulty: 'easy',
    category: 'strings',
    solution:
      '#include <iostream>\n#include <string>\n\nint main() {\n    std::string vowels = "aeiou";\n    int count = 0;\n    for (char c : std::string("education")) {\n        if (vowels.find(c) != std::string::npos) ++count;\n    }\n    std::cout << count << \'\\n\';\n}',
    explanation:
      'find returns string::npos for an absent character. Each vowel contributes one to the count.',
  },
  {
    id: 20,
    title: 'Palindrome check',
    description: 'Determine whether level reads the same in both directions.',
    difficulty: 'easy',
    category: 'strings',
    solution:
      '#include <iostream>\n#include <algorithm>\n#include <string>\n\nint main() {\n    std::string word = "level";\n    bool same = std::equal(word.begin(), word.end(), word.rbegin());\n    std::cout << (same ? "Palindrome" : "Different") << \'\\n\';\n}',
    explanation:
      'A reverse iterator traverses the word from the last character. Comparing the matching positions checks the whole word.',
  },
  {
    id: 21,
    title: 'Prime numbers through 50',
    description: 'Use a reusable function to list every prime up to 50.',
    difficulty: 'medium',
    category: 'functions',
    solution:
      "#include <iostream>\n\nbool prime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d <= n / d; ++d)\n        if (n % d == 0) return false;\n    return true;\n}\n\nint main() {\n    for (int n = 2; n <= 50; ++n)\n        if (prime(n)) std::cout << n << ' ';\n}",
    explanation:
      'Each composite integer has a divisor no larger than its square root. Comparing d with n / d avoids overflow from squaring d.',
  },
  {
    id: 22,
    title: 'Greatest common divisor',
    description: 'Find the greatest common divisor of 84 and 30 by recursion.',
    difficulty: 'medium',
    category: 'recursion',
    solution:
      "#include <iostream>\n\nint gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}\n\nint main() {\n    std::cout << gcd(84, 30) << '\\n';\n}",
    explanation:
      'Replacing the pair with the second number and the remainder preserves the common divisors. The second value reaches zero and the answer is 6.',
  },
  {
    id: 23,
    title: 'Rotate a sequence',
    description:
      'Move the first two elements of 1, 2, 3, 4, 5 to the back, preserving order.',
    difficulty: 'medium',
    category: 'arrays',
    solution:
      "#include <iostream>\n#include <algorithm>\n#include <vector>\n\nint main() {\n    std::vector<int> a{1, 2, 3, 4, 5};\n    std::rotate(a.begin(), a.begin() + 2, a.end());\n    for (int x : a) std::cout << x << ' ';\n}",
    explanation:
      'rotate makes the middle iterator the new first element. The prefix is moved behind the remaining three elements.',
  },
  {
    id: 24,
    title: 'Transpose a rectangular matrix',
    description:
      'Transpose a 2 by 3 integer matrix and print its three new rows.',
    difficulty: 'medium',
    category: 'matrices',
    solution:
      "#include <iostream>\n\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    for (int col = 0; col < 3; ++col) {\n        for (int row = 0; row < 2; ++row)\n            std::cout << a[row][col] << ' ';\n        std::cout << '\\n';\n    }\n}",
    explanation:
      'Each input row becomes a column. Reading a fixed input column from top to bottom yields one output row.',
  },
  {
    id: 25,
    title: 'Second distinct maximum',
    description:
      'Find the second largest distinct number among 5, 8, 8, 1, 4. Handle fewer than two distinct entries.',
    difficulty: 'medium',
    category: 'arrays',
    solution:
      '#include <iostream>\n#include <set>\n#include <iterator>\n\nint main() {\n    std::set<int> values{5, 8, 8, 1, 4};\n    if (values.size() < 2) std::cout << "Missing";\n    else std::cout << *std::next(values.rbegin());\n}',
    explanation:
      'A set removes duplicates as it orders values. The second reverse iterator points to 5 after the maximum 8.',
  },
  {
    id: 26,
    title: 'Insertion sort',
    description: 'Sort 6, 2, 5, 1 without calling a library sorting function.',
    difficulty: 'medium',
    category: 'sorting',
    solution:
      "#include <iostream>\n\nint main() {\n    int a[] = {6, 2, 5, 1};\n    for (int i = 1; i < 4; ++i) {\n        int key = a[i], j = i;\n        while (j > 0 && a[j - 1] > key) {\n            a[j] = a[j - 1];\n            --j;\n        }\n        a[j] = key;\n    }\n    for (int x : a) std::cout << x << ' ';\n}",
    explanation:
      'The prefix before i is already sorted. Move larger elements one position to the right and place the saved value in the gap.',
  },
  {
    id: 27,
    title: 'Group anagrams',
    description:
      'Group eat, tea, rat, ate and tar by rearranging their letters into a common key.',
    difficulty: 'medium',
    category: 'strings',
    solution:
      '#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::map<std::string, std::vector<std::string>> groups;\n    for (std::string word : {"eat", "tea", "rat", "ate", "tar"}) {\n        std::string key = word;\n        std::sort(key.begin(), key.end());\n        groups[key].push_back(word);\n    }\n    for (const auto& group : groups) {\n        for (const auto& word : group.second) std::cout << word << \' \';\n        std::cout << \'\\n\';\n    }\n}',
    explanation:
      'Sorted copies agree exactly when words contain the same character frequencies. The map retains each original spelling in its group.',
  },
  {
    id: 28,
    title: 'Parse scores from a line',
    description:
      'Read comma-separated whole numbers from the string 4,8,12 and print their total.',
    difficulty: 'medium',
    category: 'streams',
    solution:
      "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream in(\"4,8,12\");\n    std::string token;\n    int total = 0;\n    while (std::getline(in, token, ',')) total += std::stoi(token);\n    std::cout << total << '\\n';\n}",
    explanation:
      'getline stops at the comma. Each valid token becomes an integer with stoi, giving a total of 24.',
  },
  {
    id: 29,
    title: 'Protect a running balance',
    description:
      'Store a balance of 75 privately. Accept a withdrawal of 20, reject a withdrawal of 80 and show what remains.',
    difficulty: 'medium',
    category: 'classes',
    solution:
      "#include <iostream>\n\nclass Wallet {\n    int amount;\npublic:\n    explicit Wallet(int initial) : amount(initial) {}\n    bool withdraw(int n) {\n        if (n < 0 || n > amount) return false;\n        amount -= n;\n        return true;\n    }\n    int balance() const { return amount; }\n};\n\nint main() {\n    Wallet wallet(75);\n    wallet.withdraw(20);\n    wallet.withdraw(80);\n    std::cout << wallet.balance() << '\\n';\n}",
    explanation:
      'The method checks each request before subtracting. Negative or excessive amounts leave the balance unchanged.',
  },
  {
    id: 30,
    title: 'Serve a waiting line',
    description:
      'Put Ada and Max in a queue, serve Ada and then add Zoe. Display the remaining names in service order.',
    difficulty: 'medium',
    category: 'containers',
    solution:
      '#include <iostream>\n#include <queue>\n#include <string>\n\nint main() {\n    std::queue<std::string> line;\n    line.push("Ada");\n    line.push("Max");\n    line.pop();\n    line.push("Zoe");\n    while (!line.empty()) {\n        std::cout << line.front() << \'\\n\';\n        line.pop();\n    }\n}',
    explanation:
      'The queue removes from the front and inserts at the back. Max is still ahead of Zoe.',
  },
  {
    id: 31,
    title: 'Count eligible records',
    description:
      'Count scores of 60 or more in 40, 60, 80 and 50 with a lambda capturing the threshold.',
    difficulty: 'medium',
    category: 'algorithms',
    solution:
      '#include <iostream>\n#include <algorithm>\n#include <vector>\n\nint main() {\n    std::vector<int> scores{40, 60, 80, 50};\n    int cutoff = 60;\n    auto passed = [cutoff](int v) { return v >= cutoff; };\n    std::cout << std::count_if(scores.begin(), scores.end(), passed);\n}',
    explanation:
      'The lambda captures a copy of the threshold and returns true for each qualifying value. count_if reports two matches.',
  },
  {
    id: 32,
    title: 'Build a linked list with automatic cleanup',
    description:
      'Build a two-node list containing 4 followed by 9. Traverse it without transferring ownership.',
    difficulty: 'hard',
    category: 'ownership',
    solution:
      "#include <iostream>\n#include <memory>\n\nstruct Node {\n    int value;\n    std::unique_ptr<Node> next;\n    explicit Node(int x) : value(x) {}\n};\n\nint main() {\n    auto head = std::make_unique<Node>(4);\n    head->next = std::make_unique<Node>(9);\n    for (Node* node = head.get(); node; node = node->next.get())\n        std::cout << node->value << ' ';\n}",
    explanation:
      'Each node owns its successor. A non-owning pointer walks the list. When head leaves scope the chain is released automatically.',
  },
  {
    id: 33,
    title: 'Shortest unweighted distances',
    description:
      'Starting at vertex 0, find the minimum edge counts to vertices 1, 2 and 3. Edges are 0 to 1, 0 to 2, 1 to 3 and 2 to 3.',
    difficulty: 'hard',
    category: 'graphs',
    solution:
      "#include <iostream>\n#include <queue>\n#include <vector>\n\nint main() {\n    std::vector<std::vector<int>> graph{{1, 2}, {3}, {3}, {}};\n    std::vector<int> distance(4, -1);\n    std::queue<int> work;\n    distance[0] = 0;\n    work.push(0);\n    while (!work.empty()) {\n        int u = work.front();\n        work.pop();\n        for (int v : graph[u]) {\n            if (distance[v] != -1) continue;\n            distance[v] = distance[u] + 1;\n            work.push(v);\n        }\n    }\n    for (int d : distance) std::cout << d << ' ';\n}",
    explanation:
      'Breadth-first search visits vertices a layer at a time. Marking on enqueue prevents competing paths from inserting the same vertex twice.',
  },
  {
    id: 34,
    title: 'Minimum coins',
    description:
      'Form 6 using as few coins as possible with denominations 1, 3 and 4. Each denomination is unlimited.',
    difficulty: 'hard',
    category: 'dynamic programming',
    solution:
      "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    int target = 6;\n    std::vector<int> best(target + 1, target + 1);\n    best[0] = 0;\n    for (int n = 1; n <= target; ++n) {\n        for (int coin : {1, 3, 4}) {\n            if (coin <= n)\n                best[n] = std::min(best[n], 1 + best[n - coin]);\n        }\n    }\n    std::cout << best[target] << '\\n';\n}",
    explanation:
      'For each partial amount, compare every possible final coin. Two threes beat the greedy choice of a four and two ones.',
  },
  {
    id: 35,
    title: 'Keep the three largest scores',
    description:
      'Read 7, 5, 10, 8, 1 and 9 and print the three largest scores in ascending order. Keep only a small heap.',
    difficulty: 'hard',
    category: 'heaps',
    solution:
      "#include <iostream>\n#include <vector>\n#include <queue>\n#include <functional>\n\nint main() {\n    std::priority_queue<int, std::vector<int>, std::greater<int>> top;\n    for (int score : {7, 5, 10, 8, 1, 9}) {\n        top.push(score);\n        if (top.size() > 3) top.pop();\n    }\n    while (!top.empty()) {\n        std::cout << top.top() << ' ';\n        top.pop();\n    }\n}",
    explanation:
      'A min-heap of size three discards the smallest score whenever a fourth arrives. The survivors are 8, 9 and 10.',
  },
  {
    id: 36,
    title: 'Maximum contiguous total',
    description:
      'Find the largest sum of three consecutive values in 3, -2, 6, 8, 1 without recomputing each window.',
    difficulty: 'hard',
    category: 'sliding window',
    solution:
      '#include <iostream>\n#include <algorithm>\n#include <vector>\n\nint main() {\n    std::vector<int> a{3, -2, 6, 8, 1};\n    int sum = a[0] + a[1] + a[2], best = sum;\n    for (std::size_t i = 3; i < a.size(); ++i) {\n        sum += a[i] - a[i - 3];\n        best = std::max(best, sum);\n    }\n    std::cout << best;\n}',
    explanation:
      'Start with the first three values. Each shift removes one outgoing value and adds one incoming value. The final window sums to 15.',
  },
  {
    id: 37,
    title: 'Recover the missing fraction',
    description:
      'The output should be 2.5. Preserve the two integer variables and fix the division.',
    difficulty: 'easy',
    category: 'arithmetic',
    kind: 'Debug',
    starter:
      'int total = 5, count = 2;\ndouble mean = total / count;\nstd::cout << mean;',
    solution:
      '#include <iostream>\n\nint main() {\n    int total = 5, count = 2;\n    double mean = static_cast<double>(total) / count;\n    std::cout << mean;\n}',
    explanation:
      'Casting before division makes the quotient floating point. Assigning an already truncated integer quotient to double would be too late.',
  },
  {
    id: 38,
    title: 'Stay within array bounds',
    description:
      'Find the invalid access in this loop and print all three numbers exactly once.',
    difficulty: 'easy',
    category: 'arrays',
    kind: 'Debug',
    starter:
      "int a[] = {4, 7, 9};\nfor (int i = 0; i <= 3; ++i)\n    std::cout << a[i] << ' ';",
    solution:
      "#include <iostream>\n\nint main() {\n    int a[] = {4, 7, 9};\n    for (int value : a) std::cout << value << ' ';\n}",
    explanation:
      'The last subscript is 2. A range-based loop avoids writing a bound and visits each element once.',
  },
  {
    id: 39,
    title: 'Fix the accidental assignment',
    description:
      'The starter prints Ready when the score is zero. Correct its comparison so zero prints Wait.',
    difficulty: 'easy',
    category: 'conditions',
    kind: 'Debug',
    starter:
      'int score = 0;\nif (score = 1) std::cout << "Ready";\nelse std::cout << "Wait";',
    solution:
      '#include <iostream>\n\nint main() {\n    int score = 0;\n    if (score == 1) std::cout << "Ready";\n    else std::cout << "Wait";\n}',
    explanation:
      'A single equals sign assigns 1 to the variable. Equality uses two equals signs.',
  },
  {
    id: 40,
    title: 'Keep changes made in a range loop',
    description:
      'Double every element of the original vector in place and display the new values.',
    difficulty: 'medium',
    category: 'references',
    kind: 'Debug',
    starter: 'std::vector<int> a{2, 5};\nfor (auto x : a) x *= 2;',
    solution:
      "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> a{2, 5};\n    for (auto& x : a) x *= 2;\n    for (int x : a) std::cout << x << ' ';\n}",
    explanation:
      'An ordinary auto loop variable copies each value. Binding by reference lets the assignment change the vector.',
  },
  {
    id: 41,
    title: 'Read a full name after a number',
    description:
      'The sample input is 3 followed by a newline and Ali Rao. Correct the extraction to read the complete name.',
    difficulty: 'medium',
    category: 'strings',
    kind: 'Debug',
    starter:
      'std::istringstream in("3\\nAli Rao");\nint id;\nstd::string name;\nin >> id;\nstd::getline(in, name);',
    solution:
      '#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream in("3\\nAli Rao");\n    int id;\n    std::string name;\n    in >> id;\n    std::getline(in >> std::ws, name);\n    std::cout << id << \' \' << name;\n}',
    explanation:
      'The formatted integer extraction leaves the line separator behind. std::ws consumes leading whitespace before getline reads the name.',
  },
  {
    id: 42,
    title: 'Reserve versus resize',
    description:
      'Correct the invalid element write so the vector has three entries and starts with 7.',
    difficulty: 'medium',
    category: 'vectors',
    kind: 'Debug',
    starter: 'std::vector<int> values;\nvalues.reserve(3);\nvalues[0] = 7;',
    solution:
      "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values;\n    values.resize(3);\n    values[0] = 7;\n    std::cout << values.size() << ' ' << values[0];\n}",
    explanation:
      'reserve affects capacity. resize creates the elements and makes index zero valid.',
  },
  {
    id: 43,
    title: 'Erase neighboring zeros safely',
    description:
      'Remove every zero from the vector without dereferencing invalid iterators or skipping consecutive matches.',
    difficulty: 'hard',
    category: 'iterators',
    kind: 'Debug',
    starter:
      'std::vector<int> v{0, 0, 3, 0, 6};\nfor (auto it = v.begin(); it != v.end(); ++it)\n    if (*it == 0) v.erase(it);',
    solution:
      "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{0, 0, 3, 0, 6};\n    for (auto it = v.begin(); it != v.end();) {\n        if (*it == 0) it = v.erase(it);\n        else ++it;\n    }\n    for (int n : v) std::cout << n << ' ';\n}",
    explanation:
      'erase invalidates iterators at and after the removed position. Continue from its returned iterator and advance only when keeping a value.',
  },
  {
    id: 44,
    title: 'Return a safe message',
    description:
      'Fix the function that returns a reference to an expired local string. Print the safely returned message.',
    difficulty: 'hard',
    category: 'object lifetime',
    kind: 'Debug',
    starter:
      'const std::string& message() {\n    std::string text = "Ready";\n    return text;\n}',
    solution:
      '#include <iostream>\n#include <string>\n\nstd::string message() {\n    std::string text = "Ready";\n    return text;\n}\n\nint main() {\n    std::cout << message();\n}',
    explanation:
      'Return the string by value. The caller receives a live result, and the compiler can elide the copy.',
  },
];
