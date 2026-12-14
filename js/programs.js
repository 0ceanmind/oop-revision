// Every program shown in the presentation. verify/check.mjs compiles and runs each one
// with Java and compares stdout with `out`, so what the room sees is what Java prints.

export const P = {};
const def = (id, src, code, out, extra = {}) => (P[id] = { id, src, code: code.replace(/^\n/, '').replace(/\s+$/, ''), out, ...extra });

/* ---------------- Week 02 ---------------- */
def('vars', 'W02 · Java Example: Variables', `
public class VariablesExample {
  public static void main(String[] args) {
    String studentName = "Ali";
    int age = 19;
    double gpa = 3.45;

    age = 20;

    System.out.println("Name: " + studentName);
    System.out.println("Age: " + age);
    System.out.println("GPA: " + gpa);
  }
}`, 'Name: Ali\nAge: 20\nGPA: 3.45');

def('arith', 'W02 · Java Example: Arithmetic Operators', `
public class ArithmeticExample {
  public static void main(String[] args) {
    int a = 17;
    int b = 5;

    System.out.println("a + b = " + (a + b));
    System.out.println("a - b = " + (a - b));
    System.out.println("a * b = " + (a * b));
    System.out.println("a / b = " + (a / b));
    System.out.println("a % b = " + (a % b));
  }
}`, 'a + b = 22\na - b = 12\na * b = 85\na / b = 3\na % b = 2');

def('unary', 'W02 · Java Example: Unary ++ and --', `
public class UnaryExample {
  public static void main(String[] args) {
    int x = 5;
    System.out.println("x = " + x);
    System.out.println("++x = " + (++x));
    System.out.println("x++ = " + (x++));
    System.out.println("x = " + x);
    System.out.println("--x = " + (--x));
  }
}`, 'x = 5\n++x = 6\nx++ = 6\nx = 7\n--x = 6');

def('logical', 'W02 · Java Example: Logical Operators', `
public class LogicalExample {
  public static void main(String[] args) {
    int age = 22;
    boolean hasID = true;
    boolean allowed = age >= 18 && hasID;
    boolean specialCase = age < 18 || !hasID;
    System.out.println("Allowed: " + allowed);
    System.out.println("Special case: " + specialCase);
  }
}`, 'Allowed: true\nSpecial case: false');

def('ternary', 'W02 · Java Example: Ternary Operator', `
public class TernaryExample {
  public static void main(String[] args) {
    int mark = 72;
    String result =
        mark >= 50 ? "Pass" : "Fail";
    System.out.println("Result: " + result);
  }
}`, 'Result: Pass');

def('bitwise', 'W02 · Java Example: Bitwise Operators', `
public class BitwiseExample {
  public static void main(String[] args) {
    int a = 6;
    int b = 3;

    System.out.println("a & b = " + (a & b));
    System.out.println("a | b = " + (a | b));
    System.out.println("a ^ b = " + (a ^ b));
    System.out.println("a << 1 = " + (a << 1));
    System.out.println("a >> 1 = " + (a >> 1));
  }
}`, 'a & b = 2\na | b = 7\na ^ b = 5\na << 1 = 12\na >> 1 = 3');

def('elseif', 'W02 · Java Example: else-if Ladder', `
public class GradeExample {
  public static void main(String[] args) {
    int mark = 84;

    if (mark >= 90) {
      System.out.println("Grade A");
    } else if (mark >= 80) {
      System.out.println("Grade B");
    } else if (mark >= 70) {
      System.out.println("Grade C");
    } else {
      System.out.println("Grade D/F");
    }
  }
}`, 'Grade B');

def('switch', 'W02 · Java Example: switch Statement', `
public class SwitchExample {
  public static void main(String[] args) {
    int day = 3;

    switch (day) {
      case 1:
        System.out.println("Sunday");
        break;
      case 2:
        System.out.println("Monday");
        break;
      case 3:
        System.out.println("Tuesday");
        break;
      default:
        System.out.println("Invalid day");
    }
  }
}`, 'Tuesday');

def('while', 'W02 · Java Example: while Loop', `
public class WhileExample {
  public static void main(String[] args) {
    int count = 1;

    while (count <= 5) {
      System.out.println("Count = " + count);
      count++;
    }
  }
}`, 'Count = 1\nCount = 2\nCount = 3\nCount = 4\nCount = 5');

def('dowhile', 'W02 · Java Example: do-while Loop', `
public class DoWhileExample {
  public static void main(String[] args) {
    int number = 5;

    do {
      System.out.println("Number = " + number);
      number++;
    } while (number < 3);
  }
}`, 'Number = 5');

def('break', 'W02 · Java Example: break', `
public class BreakExample {
  public static void main(String[] args) {
    for (int i = 1; i <= 10; i++) {
      if (i == 6) {
        break;
      }
      System.out.print(i + " ");
    }
  }
}`, '1 2 3 4 5');

def('continue', 'W02 · Java Example: continue', `
public class ContinueExample {
  public static void main(String[] args) {
    for (int i = 1; i <= 5; i++) {
      if (i == 3) {
        continue;
      }
      System.out.print(i + " ");
    }
  }
}`, '1 2 4 5');

def('array', 'W02 · Java Example: Create and Access an Array', `
public class ArrayExample {
  public static void main(String[] args) {
    int[] marks = {90, 85, 78, 92};

    System.out.println("First = " + marks[0]);
    System.out.println("Third = " + marks[2]);
    System.out.println("Length = " + marks.length);
  }
}`, 'First = 90\nThird = 78\nLength = 4');

def('highest', 'W02 · Mini Program: Find the Highest Mark', `
public class HighestMark {
  public static void main(String[] args) {
    int[] marks = {72, 88, 91, 65, 84};
    int highest = marks[0];

    for (int mark : marks) {
      if (mark > highest) {
        highest = mark;
      }
    }

    System.out.println(
        "Highest mark = " + highest);
  }
}`, 'Highest mark = 91');

/* ---------------- Week 03 ---------------- */
def('creating', 'W03 · Example 2: Creating an Object', `
class CourseEnrollment {
  String courseName;
  int studentId;
  double creditHours;
}

public class Demo {
  public static void main(String[] args) {
    CourseEnrollment enrollment1 =
        new CourseEnrollment();

    enrollment1.courseName =
        "Object Oriented Programming";
    enrollment1.studentId = 12;
    enrollment1.creditHours = 4.5;

    System.out.println(enrollment1.courseName);
  }
}`, 'Object Oriented Programming');

def('twoObjects', 'W03 · Example 3: Two Objects from One Class', `
class CourseSection {
  String sectionName;
  double capacity;
}

public class Demo {
  public static void main(String[] args) {
    CourseSection section1 = new CourseSection();
    CourseSection section2 = new CourseSection();

    section1.sectionName = "OOP Section A";
    section1.capacity = 22.5;

    section2.sectionName = "OOP Section B";
    section2.capacity = 18.0;

    System.out.println(section1.sectionName
        + ": " + section1.capacity);
    System.out.println(section2.sectionName
        + ": " + section2.capacity);
  }
}`, 'OOP Section A: 22.5\nOOP Section B: 18.0');

def('validation', 'W03 · Example 9: Method with Validation', `
class StudentProgress {
  int completedCredits;

  void addCredits(int amount) {
    if (amount > 0) {
      completedCredits = completedCredits + amount;
    }
  }
}

public class Demo {
  public static void main(String[] args) {
    StudentProgress progress = new StudentProgress();
    progress.addCredits(30);
    progress.addCredits(-3);
    System.out.println("Completed credits = "
        + progress.completedCredits);
  }
}`, 'Completed credits = 30');

def('account', 'W03 · Example 11: private Field with Controlled public Method', `
class StudentAccount {
  private double tuitionBalance;

  public void addPayment(double amount) {
    if (amount > 0) {
      tuitionBalance += amount;
    }
  }

  public void showTuitionBalance() {
    System.out.println(
        "Tuition balance = " + tuitionBalance);
  }
}

public class Demo {
  public static void main(String[] args) {
    StudentAccount account = new StudentAccount();
    account.addPayment(25);
    account.showTuitionBalance();
  }
}`, 'Tuition balance = 25.0');

def('thisNo', 'W03 · Example 12: Name Conflict without this', `
class Student {
  int yearLevel;

  void setYearLevel(int yearLevel) {
    yearLevel = yearLevel;
  }
}

public class Demo {
  public static void main(String[] args) {
    Student f = new Student();
    f.setYearLevel(3);
    System.out.println(f.yearLevel);
  }
}`, '0');

def('thisYes', 'W03 · Example 13: Resolve the Conflict with this', `
class Student {
  int yearLevel;

  void setYearLevel(int yearLevel) {
    this.yearLevel = yearLevel;
  }
}

public class Demo {
  public static void main(String[] args) {
    Student f = new Student();
    f.setYearLevel(3);
    System.out.println(f.yearLevel);
  }
}`, '3');

/* ---------------- Week 04 ---------------- */
def('ctorDefault', 'W04 · Example 1: Simple Constructor', `
class Student {
  int id;
  String name;

  Student() {
    id = 100;
    name = "New Student";
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    System.out.println(s.id);
    System.out.println(s.name);
  }
}`, '100\nNew Student');

def('ctorValid', 'W04 · Example 4: Constructor Validation', `
class CourseSection {
  int capacity;

  CourseSection(int capacity) {
    if (capacity >= 10) {
      this.capacity = capacity;
    } else {
      this.capacity = 10;
    }
  }
}

public class Demo {
  public static void main(String[] args) {
    CourseSection section = new CourseSection(5);
    System.out.println("Capacity = " + section.capacity);
  }
}`, 'Capacity = 10');

def('ctorOverload', 'W04 · Example 7: Constructor Overloading', `
class Course {
  String code;
  int credits;

  Course(String code) {
    this.code = code;
    credits = 3;
  }

  Course(String code, int credits) {
    this.code = code;
    this.credits = credits;
  }
}

public class Demo {
  public static void main(String[] args) {
    Course c1 = new Course("COMP220");
    Course c2 = new Course("COMP310", 4);

    System.out.println(c1.code + ": " + c1.credits);
    System.out.println(c2.code + ": " + c2.credits);
  }
}`, 'COMP220: 3\nCOMP310: 4');

def('overload', 'W04 · Example 6: Method Overloading calculateGrade()', `
class GradeTool {
  double calculateGrade(double exam) {
    return exam;
  }

  void calculateGrade(String examName) {
    System.out.println(examName);
  }

  double calculateGrade(double coursework, double exam) {
    return coursework * 0.4 + exam * 0.6;
  }
}

public class Demo {
  public static void main(String[] args) {
    GradeTool g = new GradeTool();
    g.calculateGrade("OOP");
    System.out.println(g.calculateGrade(78));
    System.out.println(g.calculateGrade(80, 70));
  }
}`, 'OOP\n78.0\n74.0');

def('staticCounter', 'W04 · Example 9: static Student Counter', `
class Student {
  static int totalStudents = 0;
  String name;
  int id;

  Student(int id, String name) {
    this.id = id;
    this.name = name;
    totalStudents++;
  }
}

public class Demo {
  public static void main(String[] args) {
    new Student(111, "Ahmad");
    new Student(222, "Sara");
    new Student(333, "Ali");

    System.out.println(Student.totalStudents);
  }
}`, '3');

def('gc', 'W04 · Example 11: Object Becomes Unreachable', `
class Student {
  String name;

  Student(String name) {
    this.name = name;
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student("Maha");
    System.out.println(s.name);

    s = null;
  }
}`, 'Maha');

/* ---------------- Week 05 ---------------- */
def('inherit1', 'W05 · Example 1: First Inheritance Program', `
class Person {
  String name;

  void showName() {
    System.out.println("Name: " + name);
  }
}

class Student extends Person {
  int studentId;

  void registerCourse() {
    System.out.println(name + " registered OOP");
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    s.name = "Maha";
    s.studentId = 101;
    s.showName();
    System.out.println("ID: " + s.studentId);
    s.registerCourse();
  }
}`, 'Name: Maha\nID: 101\nMaha registered OOP');

def('privateField', 'W05 · Example 2: private Superclass Field', `
class Person {
  private String email;

  void setEmail(String email) {
    this.email = email;
  }

  void showEmail() {
    System.out.println(email);
  }
}

class Student extends Person {
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    s.setEmail("student@nu.edu.om");
    s.showEmail();
  }
}`, 'student@nu.edu.om');

def('multilevel', 'W05 · Example 4: Multilevel Inheritance', `
class Person {
  String name = "Sara";
}

class Student extends Person {
  int studentId = 220;
}

class PostgraduateStudent extends Student {
  String researchArea = "Cybersecurity";
}

public class Demo {
  public static void main(String[] args) {
    PostgraduateStudent p = new PostgraduateStudent();
    System.out.println(p.name);
    System.out.println(p.studentId);
    System.out.println(p.researchArea);
  }
}`, 'Sara\n220\nCybersecurity');

def('ctorOrder', 'W05 · Example 10: Constructor Execution Order', `
class Person {
  String title = "Member";

  Person() {
    System.out.println("Person constructor");
  }
}

class Student extends Person {
  String title = "Lecturer";

  Student() {
    System.out.println("Student constructor");
  }

  void printTitles() {
    System.out.println(title);
    System.out.println(super.title);
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    s.printTitles();
  }
}`, 'Person constructor\nStudent constructor\nLecturer\nMember');

def('superCtor', 'W05 · Example 7: Calling a Superclass Constructor', `
class Person {
  String name;

  Person(String name) {
    this.name = name;
  }
}

class Student extends Person {
  int id;

  Student(String name, int id) {
    super(name);
    this.id = id;
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student("Huda", 310);
    System.out.println(s.name + " - " + s.id);
  }
}`, 'Huda - 310');

def('finalClass', 'W05 · Example 11: final Class', `
final class UniversityPolicy {
  void showPolicy() {
    System.out.println("Academic integrity policy");
  }
}

// NOT allowed: compile-time error
// class DepartmentPolicy extends UniversityPolicy { }

public class Demo {
  public static void main(String[] args) {
    UniversityPolicy p = new UniversityPolicy();
    p.showPolicy();
  }
}`, 'Academic integrity policy');

def('overrideSuper', 'W05 · Example 15: Override and Reuse with super', `
class Course {
  void showDetails() {
    System.out.println("Course details");
  }
}

class OnlineCourse extends Course {
  @Override
  void showDetails() {
    super.showDetails();
    System.out.println("Delivery: Online");
  }
}

public class Demo {
  public static void main(String[] args) {
    OnlineCourse c = new OnlineCourse();
    c.showDetails();
  }
}`, 'Course details\nDelivery: Online');

def('twoOverride', 'W05 · Example 17: Two Subclasses Override Differently', `
class UniversityMember {
  void accessPortal() {
    System.out.println("General portal");
  }
}

class Student extends UniversityMember {
  @Override
  void accessPortal() {
    System.out.println("Student portal");
  }
}

class Lecturer extends UniversityMember {
  @Override
  void accessPortal() {
    System.out.println("Lecturer portal");
  }
}

public class Demo {
  public static void main(String[] args) {
    new Student().accessPortal();
    new Lecturer().accessPortal();
  }
}`, 'Student portal\nLecturer portal');

/* ---------------- Week 06 ---------------- */
def('fqn', 'W06 · Example 3: Fully Qualified Class Name', `
public class Demo {
  public static void main(String[] args) {
    java.util.ArrayList<String> courses =
        new java.util.ArrayList<String>();

    courses.add("OOP");
    courses.add("Web Development");

    System.out.println(courses.size());
  }
}`, '2');

def('ifaceRef', 'W06 · Example 7: Interface Reference', `
interface Registrable {
  int PASS_MARK = 50;
  void register();
}

class CourseRegistration implements Registrable {
  public void register() {
    System.out.println("Course registered");
    System.out.println("Pass Mark: " + PASS_MARK);
  }
}

public class Demo {
  public static void main(String[] args) {
    Registrable r = new CourseRegistration();
    r.register();
  }
}`, 'Course registered\nPass Mark: 50');

def('ifaceDefault', 'W06 · Example 9: static and default Methods in an Interface', `
interface UniversityUser {
  void login();

  default void showUniversity() {
    System.out.println("National University");
  }

  static boolean isPass(double mark) {
    return mark >= 50;
  }
}

class Student implements UniversityUser {
  public void login() {
    System.out.println("Student login");
  }
}

public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    s.login();
    s.showUniversity();
    System.out.println(UniversityUser.isPass(72));
  }
}`, 'Student login\nNational University\ntrue');

def('ifaceExtends', 'W06 · Example 13: Interface Extends Two Interfaces', `
interface Printable {
  void print();
}

interface Downloadable {
  void download();
}

interface ReportService extends Printable, Downloadable {
}

class GradeReport implements ReportService {
  public void print() {
    System.out.println("Report printed");
  }

  public void download() {
    System.out.println("Report downloaded");
  }
}

public class Demo {
  public static void main(String[] args) {
    GradeReport r = new GradeReport();
    r.print();
    r.download();
  }
}`, 'Report printed\nReport downloaded');

def('printable', 'W06 · Example 16: Same Interface, Unrelated Classes', `
interface Printable {
  void print();
}

class StudentCard implements Printable {
  public void print() {
    System.out.println("Student card");
  }
}

class CourseReport implements Printable {
  public void print() {
    System.out.println("Course report");
  }
}

public class Demo {
  public static void main(String[] args) {
    Printable p1 = new StudentCard();
    Printable p2 = new CourseReport();

    p1.print();
    p2.print();
  }
}`, 'Student card\nCourse report');

/* ---------------- Week 07 ---------------- */
def('divide', 'W07 · Example 1: ArithmeticException', `
public class DivideDemo {
  public static void main(String[] args) {
    try {
      int a = 42;
      int b = 0;
      System.out.println(a / b);
    } catch (ArithmeticException e) {
      System.out.println("Cannot divide by zero");
    }
    System.out.println("Program continues");
  }
}`, 'Cannot divide by zero\nProgram continues');

def('finally', 'W07 · Example 2: finally', `
public class FinallyDemo {
  public static void main(String[] args) {
    try {
      int[] marks = {75, 88};
      System.out.println(marks[3]);
    } catch (ArrayIndexOutOfBoundsException e) {
      System.out.println("Invalid array index");
    } finally {
      System.out.println("Finally executed");
    }
    System.out.println("After the block");
  }
}`, 'Invalid array index\nFinally executed\nAfter the block');

def('multiCatch', 'W07 · Example 3: Multiple catch Blocks', `
public class MultipleCatch {
  public static void main(String[] args) {
    String value = "abc";
    try {
      int number = Integer.parseInt(value);
      System.out.println(100 / number);
    } catch (NumberFormatException e) {
      System.out.println("Not a valid number");
    } catch (ArithmeticException e) {
      System.out.println("Division error");
    }
  }
}`, 'Not a valid number');

def('throwEx', 'W07 · Example 4: throw', `
public class AgeCheck {
  public static void main(String[] args) {
    try {
      int age = 15;
      if (age < 18) {
        throw new IllegalArgumentException(
            "Not eligible to vote");
      }
      System.out.println("Eligible");
    } catch (IllegalArgumentException e) {
      System.out.println(e.getMessage());
    }
  }
}`, 'Not eligible to vote');

def('throwsEx', 'W07 · Example 5: throws', `
public class ThrowsDemo {
  static void checkAge(int age)
      throws IllegalArgumentException {
    if (age < 18) {
      throw new IllegalArgumentException(
          "Age must be at least 18");
    }
  }
  public static void main(String[] args) {
    try { checkAge(16); }
    catch (IllegalArgumentException e) {
      System.out.println(e.getMessage());
    }
  }
}`, 'Age must be at least 18');

def('checked', 'W07 · Example 6: Checked Exception', `
import java.io.IOException;

public class CheckedDemo {
  static void loadFile() throws IOException {
    throw new IOException("File unavailable");
  }
  public static void main(String[] args) {
    try {
      loadFile();
    } catch (IOException e) {
      System.out.println(e.getMessage());
    }
  }
}`, 'File unavailable');

def('extendThread', 'W07 · Example 7: Extend Thread', `
class CounterThread extends Thread {
  @Override
  public void run() {
    for (int i = 1; i <= 3; i++) {
      System.out.println("Worker: " + i);
    }
  }
}

public class ThreadDemo {
  public static void main(String[] args)
      throws InterruptedException {
    CounterThread worker = new CounterThread();
    worker.start();
    worker.join();
    System.out.println("Finished");
  }
}`, 'Worker: 1\nWorker: 2\nWorker: 3\nFinished');

def('runnable', 'W07 · Example 8: Implement Runnable', `
class PrintTask implements Runnable {
  public void run() {
    for (int i = 1; i <= 3; i++) {
      System.out.println("Task: " + i);
    }
  }
}

public class RunnableDemo {
  public static void main(String[] args)
      throws InterruptedException {
    Thread t = new Thread(new PrintTask());
    t.start();
    t.join();
    System.out.println("Done");
  }
}`, 'Task: 1\nTask: 2\nTask: 3\nDone');

def('twoThreads', 'W07 · Example 9: Two Concurrent Threads', `
class NamedTask implements Runnable {
  private final String name;
  NamedTask(String name) { this.name = name; }
  public void run() {
    for (int i = 1; i <= 3; i++) {
      System.out.println(name + ": " + i);
    }
  }
}

public class TwoThreads {
  public static void main(String[] args)
      throws InterruptedException {
    Thread a = new Thread(new NamedTask("A"));
    Thread b = new Thread(new NamedTask("B"));
    a.start(); b.start();
    a.join(); b.join();
    System.out.println("Both finished");
  }
}`, 'A: 1\nB: 1\nA: 2\nB: 2\nA: 3\nB: 3\nBoth finished', { nondet: true });

/* ---------------- Mock exam: Questions 1 to 10 (choose one) ---------------- */
export const MCQ = [
  { q: 1, topic: 'Loops and %', code: `
public class Demo {
  public static void main(String[] args) {
    int total = 0;
    for (int i = 1; i <= 4; i++) {
      if (i % 2 == 0) total += i;
    }
    System.out.println(total);
  }
}`, options: ['2', '6', '4', '10'], answer: 1, why: 'Only even i are added: 2 + 4 = 6.' },
  { q: 2, topic: 'Arrays', code: `
public class Demo {
  public static void main(String[] args) {
    int[] a = {12, 8, 15};
    a[1] = a[0] + 2;
    System.out.println(a[1] + a[2]);
  }
}`, options: ['23', '27', '14', '29'], answer: 3, why: 'a[1] becomes 12 + 2 = 14, then 14 + 15 = 29.' },
  { q: 3, topic: 'Separate objects', code: `
class Box {
  int size = 4;
  void grow(int n) { size += n; }
}

public class Demo {
  public static void main(String[] args) {
    Box a = new Box();
    Box b = new Box();
    a.grow(3);
    System.out.println(a.size + "" + b.size);
  }
}`, options: ['4  4', '7  4', '4  7', '7  7'], answer: 1, actual: '74',
    why: 'Only object a grows to 7; b keeps 4. Java prints 74 because "" adds no space; option B is the 7 then 4 choice.' },
  { q: 4, topic: 'Encapsulation', code: `
class Wallet {
  private int cash = 20;
  public void add(int n) { if (n > 0) cash += n; }
  public int getCash() { return cash; }
}

public class Demo {
  public static void main(String[] args) {
    Wallet w = new Wallet();
    w.add(-5);
    w.add(10);
    System.out.println(w.getCash());
  }
}`, options: ['15', '30', '20', '25'], answer: 1, why: 'add(-5) is rejected by the validation, add(10) gives 20 + 10 = 30.' },
  { q: 5, topic: 'Constructor overloading', code: `
class Ticket {
  int price;
  Ticket(int price) { this.price = price; }
  Ticket() { price = 5; }
}

public class Demo {
  public static void main(String[] args) {
    Ticket a = new Ticket();
    Ticket b = new Ticket(12);
    System.out.println(a.price + b.price);
  }
}`, options: ['17', '12', '24', '10'], answer: 0, why: 'No-argument constructor sets 5, the other sets 12: 5 + 12 = 17.' },
  { q: 6, topic: 'static', code: `
class Item {
  static int count = 0;
  Item() { count++; }
}

public class Demo {
  public static void main(String[] args) {
    Item a = new Item();
    Item b = new Item();
    System.out.println(Item.count);
  }
}`, options: ['3', '1', '0', '2'], answer: 3, why: 'One shared count, incremented by each of the two constructor calls.' },
  { q: 7, topic: 'Inheritance', code: `
class Device {
  int power = 10;
}

class Fan extends Device {
  int speed = 3;
}

public class Demo {
  public static void main(String[] args) {
    Fan f = new Fan();
    System.out.println(f.power * f.speed);
  }
}`, options: ['3', '13', '30', '10'], answer: 2, why: 'Fan inherits power = 10 and adds speed = 3: 10 * 3 = 30.' },
  { q: 8, topic: 'Overriding + super', code: `
class Service {
  int fee() { return 10; }
}

class Delivery extends Service {
  int fee() { return super.fee() + 5; }
}

public class Demo {
  public static void main(String[] args) {
    Service s = new Delivery();
    System.out.println(s.fee());
  }
}`, options: ['15', '5', '20', '10'], answer: 0, why: 'The object is a Delivery, so its override runs: super.fee() + 5 = 15.' },
  { q: 9, topic: 'Interfaces', code: `
interface Chargeable {
  int fee();
}

class Parking implements Chargeable {
  public int fee() { return 4; }
}

public class Demo {
  public static void main(String[] args) {
    Chargeable c = new Parking();
    System.out.println(c.fee() * 3);
  }
}`, options: ['12', '4', '7', '3'], answer: 0, why: 'The interface reference calls Parking.fee(): 4 * 3 = 12.' },
  { q: 10, topic: 'try / catch / finally', code: `
public class Demo {
  public static void main(String[] args) {
    try {
      int n = Integer.parseInt("abc");
      System.out.println(n);
    } catch (NumberFormatException e) {
      System.out.println("Invalid");
    } finally {
      System.out.println("End");
    }
  }
}`, options: ['End', 'Invalid', 'End\nInvalid', 'Invalid\nEnd'], answer: 3, why: '"abc" is not a number, so catch prints Invalid, then finally prints End.' },
];

/* ---------------- Mock exam: Questions 11 to 15 (matching) ---------------- */
export const MATCH = [
  { q: 11, topic: 'Operators', prompts: [
`public class Demo {
  public static void main(String[] args) {
    int x = 15;
    System.out.println(x % 4);
  }
}`,
`public class Demo {
  public static void main(String[] args) {
    int x = 3;
    System.out.println(x++ + 2);
  }
}`,
`public class Demo {
  public static void main(String[] args) {
    int x = 3;
    System.out.println(++x + 2);
  }
}`], choices: ['6', '5', '3'], answer: [2, 1, 0] },
  { q: 12, topic: 'Objects and methods', prompts: [
`class A { int n; A(int n) { this.n = n; } }
public class Demo {
  public static void main(String[] args) {
    System.out.println(new A(9).n);
  }
}`,
`class A { int twice(int n) { return n * 2; } }
public class Demo {
  public static void main(String[] args) {
    System.out.println(new A().twice(6));
  }
}`,
`class A { int n = 8; }
public class Demo {
  public static void main(String[] args) {
    A a = new A();
    A b = new A();
    a.n = 2;
    System.out.println(b.n);
  }
}`], choices: ['8', '12', '9'], answer: [2, 1, 0] },
  { q: 13, topic: 'Overloading, hiding, static', prompts: [
`class A { int f(int x) { return x + 1; }
  int f(int x, int y) { return x + y; } }
public class Demo {
  public static void main(String[] args) {
    System.out.println(new A().f(4, 7));
  }
}`,
`class A { int n = 3; }
class B extends A { int n = 6; }
public class Demo {
  public static void main(String[] args) {
    System.out.println(new B().n);
  }
}`,
`class A { static int n = 5; A() { n += 2; } }
public class Demo {
  public static void main(String[] args) {
    new A();
    new A();
    System.out.println(A.n);
  }
}`], choices: ['9', '11', '6'], answer: [1, 2, 0] },
  { q: 14, topic: 'Packages and interfaces', prompts: [
`import java.util.ArrayList;
public class Demo {
  public static void main(String[] args) {
    ArrayList<String> a = new ArrayList<>();
    a.add("Java");
    a.add("OOP");
    System.out.println(a.size());
  }
}`,
`interface A { int N = 7; }
public class Demo {
  public static void main(String[] args) {
    System.out.println(A.N);
  }
}`,
`interface A { default int f() { return 4; } }
class B implements A {}
public class Demo {
  public static void main(String[] args) {
    System.out.println(new B().f());
  }
}`], choices: ['7', '4', '2'], answer: [2, 0, 1] },
  { q: 15, topic: 'Threads and exceptions', prompts: [
`class Job extends Thread {
  public void run() { System.out.println("Work"); }
}
public class Demo {
  public static void main(String[] args)
      throws InterruptedException {
    Job j = new Job();
    j.start();
    j.join();
    System.out.println("Done");
  }
}`,
`public class Demo {
  public static void main(String[] args) {
    Thread t = new Thread();
    System.out.println(t.getState());
  }
}`,
`public class Demo {
  public static void main(String[] args) {
    try {
      int b = 0;
      System.out.println(8 / b);
    } catch (ArithmeticException e) {
      System.out.println("Error");
    }
  }
}`], choices: ['Work\nDone', 'Error', 'NEW'], answer: [0, 2, 1] },
];

/* ---------------- Mock exam: Questions 16 to 20 (modification) ----------------
   Each line: [text, addedAtStep, removedAtStep]. Step 0 = starter program. */
export const MODS = [
  { q: 16, topic: 'Loops and arrays', mods: [
      'Print only marks greater than or equal to 50.',
      'Count and print the number of passing marks after the loop.',
      'Calculate and print the sum of passing marks after the count.'],
    out: '70\n85\nPass count: 2\nPass total: 155', lines: [
    ['public class Demo {', 0],
    ['  public static void main(String[] args) {', 0],
    ['    int[] marks = {45, 70, 85, 30};', 0],
    ['    int count = 0;', 2],
    ['    int total = 0;', 3],
    ['    for (int m : marks) {', 0],
    ['      System.out.println(m);', 0, 1],
    ['      if (m >= 50) {', 1],
    ['        System.out.println(m);', 1],
    ['        count++;', 2],
    ['        total += m;', 3],
    ['      }', 1],
    ['    }', 0],
    ['    System.out.println("Pass count: " + count);', 2],
    ['    System.out.println("Pass total: " + total);', 3],
    ['  }', 0],
    ['}', 0]] },
  { q: 17, topic: 'Constructors, encapsulation, overloading', mods: [
      'Add a parameterized constructor using this; update main to use it.',
      'Make price private and add a public getPrice() method.',
      'Add an overloaded show(int quantity) that prints the total; call it with 3.'],
    out: 'Bag: 20\nTotal: 60', lines: [
    ['class Product {', 0],
    ['  String name;', 0],
    ['  int price;', 0, 2],
    ['  private int price;', 2],
    ['  Product(String name, int price) {', 1],
    ['    this.name = name;', 1],
    ['    this.price = price;', 1],
    ['  }', 1],
    ['  public int getPrice() { return price; }', 2],
    ['  void show() { System.out.println(name + ": " + price); }', 0],
    ['  void show(int quantity) {', 3],
    ['    System.out.println("Total: " + price * quantity);', 3],
    ['  }', 3],
    ['}', 0],
    ['', 0],
    ['public class Demo {', 0],
    ['  public static void main(String[] args) {', 0],
    ['    Product p = new Product();', 0, 1],
    ['    p.name = "Bag";', 0, 1],
    ['    p.price = 20;', 0, 1],
    ['    Product p = new Product("Bag", 20);', 1],
    ['    p.show();', 0],
    ['    p.show(3);', 3],
    ['  }', 0],
    ['}', 0]] },
  { q: 18, topic: 'Inheritance and super', mods: [
      'Create subclass Technician whose constructor calls super(name).',
      'Override salary() to return super.salary() + 100.',
      'Create Technician "Sara" in main and print her after Ali.'],
    out: 'Ali: 300\nSara: 400', lines: [
    ['class Employee {', 0],
    ['  String name;', 0],
    ['  Employee(String name) { this.name = name; }', 0],
    ['  int salary() { return 300; }', 0],
    ['}', 0],
    ['', 1],
    ['class Technician extends Employee {', 1],
    ['  Technician(String name) { super(name); }', 1],
    ['  @Override', 2],
    ['  int salary() { return super.salary() + 100; }', 2],
    ['}', 1],
    ['', 0],
    ['public class Demo {', 0],
    ['  public static void main(String[] args) {', 0],
    ['    Employee e = new Employee("Ali");', 0],
    ['    System.out.println(e.name + ": " + e.salary());', 0],
    ['    Technician t = new Technician("Sara");', 3],
    ['    System.out.println(t.name + ": " + t.salary());', 3],
    ['  }', 0],
    ['}', 0]] },
  { q: 19, topic: 'Interfaces and default methods', mods: [
      'Create interface Activatable with void activate(); LibraryCard implements it.',
      'Add default method status() that prints Ready; call it after activate().',
      'Add LabCard (prints Lab active); use an Activatable reference to call both.'],
    out: 'Card active\nReady\nLab active\nReady', lines: [
    ['interface Activatable {', 1],
    ['  void activate();', 1],
    ['  default void status() { System.out.println("Ready"); }', 2],
    ['}', 1],
    ['', 1],
    ['class LibraryCard {', 0, 1],
    ['class LibraryCard implements Activatable {', 1],
    ['  public void activate() { System.out.println("Card active"); }', 0],
    ['}', 0],
    ['', 3],
    ['class LabCard implements Activatable {', 3],
    ['  public void activate() { System.out.println("Lab active"); }', 3],
    ['}', 3],
    ['', 0],
    ['public class Demo {', 0],
    ['  public static void main(String[] args) {', 0],
    ['    LibraryCard c = new LibraryCard();', 0],
    ['    c.activate();', 0],
    ['    c.status();', 2],
    ['    Activatable a = new LabCard();', 3],
    ['    a.activate();', 3],
    ['    a.status();', 3],
    ['  }', 0],
    ['}', 0]] },
  { q: 20, topic: 'Exception handling', mods: [
      'Wrap conversion and division in try; catch NumberFormatException: Invalid number.',
      'Add a separate catch for ArithmeticException: Cannot divide by zero.',
      'Add a finally block that prints Checked after every value.'],
    out: '20\nChecked\nInvalid number\nChecked\nCannot divide by zero\nChecked', lines: [
    ['public class Demo {', 0],
    ['  public static void main(String[] args) {', 0],
    ['    String[] values = {"5", "abc", "0"};', 0],
    ['    for (String v : values) {', 0],
    ['      try {', 1],
    ['      int n = Integer.parseInt(v);', 0, 1],
    ['      System.out.println(100 / n);', 0, 1],
    ['        int n = Integer.parseInt(v);', 1],
    ['        System.out.println(100 / n);', 1],
    ['      } catch (NumberFormatException e) {', 1],
    ['        System.out.println("Invalid number");', 1],
    ['      } catch (ArithmeticException e) {', 2],
    ['        System.out.println("Cannot divide by zero");', 2],
    ['      } finally {', 3],
    ['        System.out.println("Checked");', 3],
    ['      }', 1],
    ['    }', 0],
    ['  }', 0],
    ['}', 0]] },
];

for (const m of MCQ) m.code = m.code.replace(/^\n/, '');
