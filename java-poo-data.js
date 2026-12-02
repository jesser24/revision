
(function(){
"use strict";
const exercises=[];
function add(exam,title,intro,steps,expected,starter,solution,checks,hints){
  exercises.push({exam:exam,title:title,intro:intro,steps:steps,expected:expected,starter:starter,solution:solution,checks:checks,hints:hints});
}
add(1,"Product — remise et encapsulation",
"Créer une classe Product et modifier son prix avec une remise.",
["Déclarer name et price comme attributs privés.","Créer un constructeur Product(String name, double price).","Ajouter getName(), getPrice() et setPrice(double).","Implémenter void applyDiscount(int percentage) et gérer un pourcentage invalide."],
[["new Product(\"Laptop\",100).getPrice()","100.0"],["applyDiscount(20), puis getPrice()","80.0"],["getName()","Laptop"]],
"class Product {\n    // Ton code ici\n}",
"class Product {\n    private String name;\n    private double price;\n    public Product(String name, double price) {\n        this.name = name;\n        this.price = price;\n    }\n    public String getName() { return name; }\n    public double getPrice() { return price; }\n    public void setPrice(double price) {\n        if (price < 0) throw new IllegalArgumentException(\"Prix invalide\");\n        this.price = price;\n    }\n    public void applyDiscount(int percentage) {\n        if (percentage < 0 || percentage > 100)\n            throw new IllegalArgumentException(\"Pourcentage invalide\");\n        price = price * (1 - percentage / 100.0);\n    }\n}",
[["Attributs privés","private\\s+String\\s+name\\b[\\s\\S]*private\\s+double\\s+price"],["Constructeur","Product\\s*\\(\\s*String\\s+\\w+\\s*,\\s*double\\s+\\w+"],["Getters et setter","getName\\s*\\([\\s\\S]*getPrice\\s*\\([\\s\\S]*setPrice\\s*\\("],["Méthode applyDiscount","void\\s+applyDiscount\\s*\\("],["Calcul en décimal","100\\.0|100d|100D"],["Contrôle des erreurs","IllegalArgumentException"]],
["Un constructeur porte exactement le nom de la classe.","La remise se calcule avec price * (1 - percentage / 100.0).","Attention à la division entière : 20 / 100 vaut 0 en Java."]);
add(1,"Employee et Manager — héritage",
"Utiliser extends, super et la redéfinition pour gérer le salaire avec prime.",
["Employee contient name et salary, constructeur et getSalary().","Manager extends Employee, possède bonus et appelle super(...).","Manager redéfinit getSalary() pour ajouter bonus.","Manager redéfinit toString() pour afficher nom et salaire total."],
[["Employee(\"Alice\",2000).getSalary()","2000.0"],["Manager(\"Bob\",3000,500).getSalary()","3500.0"],["Manager.toString()","Bob : 3500.0"],["Manager(\"Eva\",4000,800).getSalary()","4800.0"]],
"class Employee {\n}\n\nclass Manager extends Employee {\n}",
"class Employee {\n    private String name;\n    private double salary;\n    public Employee(String name, double salary) {\n        this.name = name; this.salary = salary;\n    }\n    public String getName() { return name; }\n    public double getSalary() { return salary; }\n}\nclass Manager extends Employee {\n    private double bonus;\n    public Manager(String name, double salary, double bonus) {\n        super(name, salary);\n        this.bonus = bonus;\n    }\n    @Override public double getSalary() {\n        return super.getSalary() + bonus;\n    }\n    @Override public String toString() {\n        return getName() + \" : \" + getSalary();\n    }\n}",
[["Héritage","class\\s+Manager\\s+extends\\s+Employee"],["Appel parent","super\\s*\\("],["Constructeur Manager","Manager\\s*\\("],["Redéfinition salaire","getSalary\\s*\\("],["Prime utilisée","bonus"],["toString","toString\\s*\\("]],
["extends exprime une relation est-un.","Dans le constructeur enfant, super(...) initialise la partie héritée.","super.getSalary() lit le salaire de base sans récursion."]);
add(1,"Shape — interfaces et polymorphisme",
"Calculer des aires de formes différentes au travers d'une même interface.",
["Créer l'interface Shape : double getArea() et String getName().","Rectangle(width,height) et Circle(radius) implémentent Shape.","L'aire du cercle est Math.PI * radius * radius.","Main.totalArea(Shape[] shapes) additionne les surfaces."],
[["Rectangle(4,5).getArea()","20.0"],["Circle(3).getArea()","28.274333882308138"],["Rectangle(3,4).getArea()","12.0"],["totalArea([ces 3 formes])","60.27433388230814"]],
"interface Shape {\n}\nclass Rectangle implements Shape {\n}\nclass Circle implements Shape {\n}\nclass Main {\n}",
"interface Shape {\n    double getArea();\n    String getName();\n}\nclass Rectangle implements Shape {\n    private double width, height;\n    public Rectangle(double width, double height) {\n        this.width = width; this.height = height;\n    }\n    public double getArea() { return width * height; }\n    public String getName() { return \"Rectangle\"; }\n}\nclass Circle implements Shape {\n    private double radius;\n    public Circle(double radius) { this.radius = radius; }\n    public double getArea() { return Math.PI * radius * radius; }\n    public String getName() { return \"Circle\"; }\n}\nclass Main {\n    public static double totalArea(Shape[] shapes) {\n        double sum = 0;\n        for (Shape s : shapes) sum += s.getArea();\n        return sum;\n    }\n}",
[["Interface","interface\\s+Shape"],["Rectangle implements Shape","class\\s+Rectangle\\s+implements\\s+Shape"],["Circle implements Shape","class\\s+Circle\\s+implements\\s+Shape"],["Aire du cercle","Math\\.PI"],["Méthode totalArea","totalArea\\s*\\("],["Boucle polymorphe","for\\s*\\("]],
["Dans une interface, les méthodes sont publiques et abstraites par défaut.","Chaque forme fournit sa propre version de getArea().","Utilise une boucle for (Shape s : shapes)."]);
add(1,"Bank et BankAccount — listes et exceptions",
"Gérer plusieurs comptes bancaires, les dépôts, retraits et transferts.",
["BankAccount : id, owner, balance privés, constructeur et getters.","deposit et withdraw refusent les montants invalides; withdraw refuse les découverts.","Bank stocke les comptes dans ArrayList<BankAccount>.","Créer addAccount, findAccount et transfer; compte inexistant = exception."],
[["Compte 1 : 1000, dépôt 200","1200.0"],["Compte 2 : 4000, retrait 400","3600.0"],["Retrait supérieur au solde","Solde insuffisant"],["Deux comptes ajoutés","2"],["Après un transfert de 400 vers compte 1","1600.0"],["Compte absent","Compte introuvable"]],
"import java.util.ArrayList;\nclass BankAccount {\n}\nclass Bank {\n}",
"import java.util.ArrayList;\nclass BankAccount {\n    private int id;\n    private String owner;\n    private double balance;\n    public BankAccount(int id, String owner, double balance) {\n        this.id = id; this.owner = owner; this.balance = balance;\n    }\n    public int getId() { return id; }\n    public String getOwner() { return owner; }\n    public double getBalance() { return balance; }\n    public void deposit(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException(\"Montant invalide\");\n        balance += amount;\n    }\n    public void withdraw(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException(\"Montant invalide\");\n        if (amount > balance) throw new IllegalArgumentException(\"Solde insuffisant\");\n        balance -= amount;\n    }\n}\nclass Bank {\n    private ArrayList<BankAccount> accounts = new ArrayList<>();\n    public void addAccount(BankAccount account) {\n        for (BankAccount a : accounts)\n            if (a.getId() == account.getId()) throw new IllegalArgumentException(\"Identifiant dupliqué\");\n        accounts.add(account);\n    }\n    public int size() { return accounts.size(); }\n    public BankAccount findAccount(int id) {\n        for (BankAccount a : accounts) if (a.getId() == id) return a;\n        throw new IllegalArgumentException(\"Compte introuvable\");\n    }\n    public void transfer(int from, int to, double amount) {\n        BankAccount src = findAccount(from), dest = findAccount(to);\n        src.withdraw(amount);\n        dest.deposit(amount);\n    }\n}",
[["Classe BankAccount","class\\s+BankAccount"],["Classe Bank","class\\s+Bank\\b"],["ArrayList typée","ArrayList\\s*<\\s*BankAccount\\s*>"],["Dépôt","deposit\\s*\\("],["Retrait","withdraw\\s*\\("],["Recherche de compte","findAccount\\s*\\("],["Transfert","transfer\\s*\\("],["Exceptions","throw\\s+new"]],
["En Java : for (BankAccount a : accounts), pas for (BankAccount : accounts).","Pour comparer deux identifiants int, utilise == ; pour String, equals().","Un transfert appelle d'abord withdraw puis deposit, après recherche des deux comptes."]);
add(1,"Library — synthèse POO",
"Bibliothèque avec classe abstraite, interfaces, emprunts et collections.",
["Créer une interface Borrowable avec borrow() et giveBack().","Créer une classe abstract Document avec title et pages.","Book et Magazine étendent Document ; Book implémente Borrowable.","Library contient une ArrayList<Document>, add, count et countBorrowed."],
[["Après ajout de 3 documents","3"],["Après ajout de 2 livres","2 livres"],["Livre déjà emprunté","Une exception explicite"],["Après retour du livre","Disponible"]],
"import java.util.ArrayList;\ninterface Borrowable {\n}\nabstract class Document {\n}\nclass Book extends Document implements Borrowable {\n}\nclass Magazine extends Document {\n}\nclass Library {\n}",
"import java.util.ArrayList;\ninterface Borrowable {\n    void borrow();\n    void giveBack();\n}\nabstract class Document {\n    private String title;\n    private int pages;\n    public Document(String title, int pages) {\n        this.title = title; this.pages = pages;\n    }\n    public String getTitle() { return title; }\n    public int getPages() { return pages; }\n}\nclass Book extends Document implements Borrowable {\n    private boolean borrowed;\n    public Book(String title, int pages) { super(title, pages); }\n    public boolean isBorrowed() { return borrowed; }\n    public void borrow() {\n        if (borrowed) throw new IllegalStateException(\"Déjà emprunté\");\n        borrowed = true;\n    }\n    public void giveBack() { borrowed = false; }\n}\nclass Magazine extends Document {\n    public Magazine(String title, int pages) { super(title, pages); }\n}\nclass Library {\n    private ArrayList<Document> documents = new ArrayList<>();\n    public void add(Document document) { documents.add(document); }\n    public int count() { return documents.size(); }\n    public long countBooks() {\n        return documents.stream().filter(d -> d instanceof Book).count();\n    }\n    public long countBorrowed() {\n        return documents.stream().filter(d -> d instanceof Book && ((Book)d).isBorrowed()).count();\n    }\n}",
[["Interface Borrowable","interface\\s+Borrowable"],["Classe abstraite","abstract\\s+class\\s+Document"],["Book extends Document","class\\s+Book\\s+extends\\s+Document"],["Book implements Borrowable","implements\\s+Borrowable"],["Collection de documents","ArrayList\\s*<\\s*Document\\s*>"],["Gestion des emprunts","borrow\\s*\\([\\s\\S]*giveBack\\s*\\("],["Détection des emprunts","isBorrowed\\s*\\("]],
["Une classe abstraite peut avoir un constructeur.","On peut étendre une classe ET implémenter une interface.","La bibliothèque manipule des Document, même si les objets concrets sont Book ou Magazine."]);
add(2,"Vehicle — état et constructeur",
"Modéliser un véhicule qui accélère et freine sans vitesse négative.",
["Créer Vehicle avec model et speed privés.","Le constructeur initialise model et speed à 0.","accelerate(int amount) ajoute une vitesse positive.","brake(int amount) n'autorise jamais une vitesse négative."],
[["Vehicle(\"Velo\").getSpeed()","0"],["accelerate(35)","35"],["brake(50)","0"]],
"class Vehicle {\n}",
"class Vehicle {\n    private String model;\n    private int speed;\n    public Vehicle(String model) { this.model = model; this.speed = 0; }\n    public String getModel() { return model; }\n    public int getSpeed() { return speed; }\n    public void accelerate(int amount) {\n        if (amount < 0) throw new IllegalArgumentException(\"Vitesse invalide\");\n        speed += amount;\n    }\n    public void brake(int amount) {\n        if (amount < 0) throw new IllegalArgumentException(\"Freinage invalide\");\n        speed = Math.max(0, speed - amount);\n    }\n}",
[["Classe Vehicle","class\\s+Vehicle"],["Constructeur","Vehicle\\s*\\("],["Encapsulation","private\\s+int\\s+speed"],["Accélérer","accelerate\\s*\\("],["Freiner","brake\\s*\\("],["Vitesse non négative","Math\\.max|if\\s*\\("]],
["Dans le constructeur, speed vaut 0.","Math.max(0, speed - amount) est pratique.","Vérifie aussi les valeurs négatives fournies en paramètre."]);
add(2,"Inventory — recherche et quantités",
"Construire un stock de produits identifiés par référence.",
["Créer Item avec sku et quantity privés.","Inventory possède ArrayList<Item>.","add(Item) rejette les identifiants dupliqués.","find(String sku) renvoie l'objet ou lance une exception."],
[["Ajout de A=4 et B=8","2 produits"],["find(\"B\").getQuantity()","8"],["Recherche d'un identifiant absent","Article introuvable"]],
"import java.util.ArrayList;\nclass Item {\n}\nclass Inventory {\n}",
"import java.util.ArrayList;\nclass Item {\n    private String sku;\n    private int quantity;\n    public Item(String sku, int quantity) {\n        if (quantity < 0) throw new IllegalArgumentException(\"Quantité invalide\");\n        this.sku = sku; this.quantity = quantity;\n    }\n    public String getSku() { return sku; }\n    public int getQuantity() { return quantity; }\n}\nclass Inventory {\n    private ArrayList<Item> items = new ArrayList<>();\n    public void add(Item item) {\n        for (Item other : items)\n            if (other.getSku().equals(item.getSku())) throw new IllegalArgumentException(\"Doublon\");\n        items.add(item);\n    }\n    public Item find(String sku) {\n        for (Item item : items) if (item.getSku().equals(sku)) return item;\n        throw new IllegalArgumentException(\"Article introuvable\");\n    }\n    public int count() { return items.size(); }\n}",
[["Classe Item","class\\s+Item"],["Classe Inventory","class\\s+Inventory"],["Liste générique","ArrayList\\s*<\\s*Item\\s*>"],["Méthode add","add\\s*\\("],["Méthode find","find\\s*\\("],["Comparaison String","\\.equals\\s*\\("],["Gestion absence","throw\\s+new"]],
["Deux String se comparent avec equals().","La liste doit contenir des Item, pas des String.","Une recherche manquée doit être gérée explicitement."]);
add(2,"Notification — interface et polymorphisme",
"Unifier l'envoi de messages par e-mail et SMS.",
["Créer interface Notifier avec String send(String message).","EmailNotifier et SmsNotifier implémentent Notifier.","EmailNotifier préfixe par Email : et SmsNotifier par SMS :.","Dispatcher.sendAll(Notifier[] services,String message) renvoie un tableau de réponses."],
[["EmailNotifier.send(\"Salut\")","Email : Salut"],["SmsNotifier.send(\"Salut\")","SMS : Salut"],["sendAll avec deux services","2 réponses"]],
"interface Notifier {\n}\nclass EmailNotifier implements Notifier {\n}\nclass SmsNotifier implements Notifier {\n}\nclass Dispatcher {\n}",
"interface Notifier { String send(String message); }\nclass EmailNotifier implements Notifier {\n    public String send(String message) { return \"Email : \" + message; }\n}\nclass SmsNotifier implements Notifier {\n    public String send(String message) { return \"SMS : \" + message; }\n}\nclass Dispatcher {\n    public static String[] sendAll(Notifier[] services, String message) {\n        String[] result = new String[services.length];\n        for (int i = 0; i < services.length; i++) result[i] = services[i].send(message);\n        return result;\n    }\n}",
[["Interface","interface\\s+Notifier"],["Email","class\\s+EmailNotifier\\s+implements\\s+Notifier"],["SMS","class\\s+SmsNotifier\\s+implements\\s+Notifier"],["send","send\\s*\\("],["sendAll","sendAll\\s*\\("],["Parcours des services","for\\s*\\("]],
["Les deux classes ont la même signature send().","Une référence Notifier peut viser un EmailNotifier ou un SmsNotifier.","Un tableau de réponses a la même longueur que celui des services."]);
add(2,"Schedule — conflits de rendez-vous",
"Créer un planning horaire qui rejette les chevauchements.",
["Appointment contient start et end (heures entières, 0 à 24).","Un constructeur valide 0 <= start < end <= 24.","Schedule stocke des Appointment dans une ArrayList.","add() refuse les intervalles qui se chevauchent (start < other.end && end > other.start)."],
[["Ajouter [9,10] puis [10,11]","Accepté"],["Ajouter [9,11] puis [10,12]","Conflit"],["Nombre d'éléments après deux ajouts compatibles","2"]],
"import java.util.ArrayList;\nclass Appointment {\n}\nclass Schedule {\n}",
"import java.util.ArrayList;\nclass Appointment {\n    private int start, end;\n    public Appointment(int start, int end) {\n        if (start < 0 || start >= end || end > 24) throw new IllegalArgumentException(\"Horaire invalide\");\n        this.start = start; this.end = end;\n    }\n    public int getStart() { return start; }\n    public int getEnd() { return end; }\n}\nclass Schedule {\n    private ArrayList<Appointment> slots = new ArrayList<>();\n    public void add(Appointment a) {\n        for (Appointment b : slots)\n            if (a.getStart() < b.getEnd() && a.getEnd() > b.getStart())\n                throw new IllegalStateException(\"Conflit\");\n        slots.add(a);\n    }\n    public int size() { return slots.size(); }\n}",
[["Appointment","class\\s+Appointment"],["Schedule","class\\s+Schedule"],["Liste","ArrayList\\s*<\\s*Appointment\\s*>"],["Conflit","getStart\\s*\\([\\s\\S]*getEnd\\s*\\("],["Exception","throw\\s+new"],["Ajouter","add\\s*\\("]],
["Des rendez-vous qui se touchent sans se chevaucher sont autorisés.","La condition de chevauchement stricte utilise < et >.","Vérifie d'abord tous les créneaux, puis ajoute à la liste."]);
add(2,"Order — composition et total",
"Composer une commande avec plusieurs lignes de facture et une remise.",
["OrderLine stocke label, unitPrice et quantity.","Order contient ArrayList<OrderLine>.","total() calcule somme des lignes (prix * quantité).","discountedTotal(int percent) applique une remise de 0 à 100 %."],
[["2 articles à 10 euros et 1 à 15 euros","35.0"],["discountedTotal(20)","28.0"],["Remise 120 %","Exception"]],
"import java.util.ArrayList;\nclass OrderLine {\n}\nclass Order {\n}",
"import java.util.ArrayList;\nclass OrderLine {\n    private String label;\n    private double unitPrice;\n    private int quantity;\n    public OrderLine(String label, double unitPrice, int quantity) {\n        if (unitPrice < 0 || quantity <= 0) throw new IllegalArgumentException(\"Ligne invalide\");\n        this.label = label; this.unitPrice = unitPrice; this.quantity = quantity;\n    }\n    public double subtotal() { return unitPrice * quantity; }\n}\nclass Order {\n    private ArrayList<OrderLine> lines = new ArrayList<>();\n    public void addLine(OrderLine line) { lines.add(line); }\n    public double total() {\n        double sum = 0;\n        for (OrderLine line : lines) sum += line.subtotal();\n        return sum;\n    }\n    public double discountedTotal(int percent) {\n        if (percent < 0 || percent > 100) throw new IllegalArgumentException(\"Remise invalide\");\n        return total() * (1 - percent / 100.0);\n    }\n}",
[["Ligne de commande","class\\s+OrderLine"],["Commande","class\\s+Order\\b"],["Collection","ArrayList\\s*<\\s*OrderLine\\s*>"],["Sous-total","subtotal\\s*\\("],["Total","total\\s*\\("],["Remise","discountedTotal\\s*\\("],["Vérification remise","IllegalArgumentException"]],
["Sépare calcul d'une ligne et calcul global.","Le prix de la commande est la somme des subtotal().","Attention à percent / 100 : il faut une division flottante."]);
add(3,"TemperatureSensor — validation",
"Créer un capteur de température avec mesures et moyenne.",
["TemperatureSensor contient id et ArrayList<Double> readings.","addReading(double) refuse une mesure inférieure à -100 ou supérieure à 200.","average() renvoie la moyenne des mesures.","average() lance une exception si aucune mesure n'existe."],
[["Mesures 10,20,30","20.0"],["Aucune mesure","Exception"],["Mesure 300","Exception"]],
"import java.util.ArrayList;\nclass TemperatureSensor {\n}",
"import java.util.ArrayList;\nclass TemperatureSensor {\n    private String id;\n    private ArrayList<Double> readings = new ArrayList<>();\n    public TemperatureSensor(String id) { this.id = id; }\n    public void addReading(double value) {\n        if (!Double.isFinite(value) || value < -100 || value > 200)\n            throw new IllegalArgumentException(\"Mesure invalide\");\n        readings.add(value);\n    }\n    public double average() {\n        if (readings.isEmpty()) throw new IllegalStateException(\"Aucune mesure\");\n        double sum = 0;\n        for (double value : readings) sum += value;\n        return sum / readings.size();\n    }\n}",
[["Classe capteur","class\\s+TemperatureSensor"],["Liste de Double","ArrayList\\s*<\\s*Double\\s*>"],["Ajout","addReading\\s*\\("],["Moyenne","average\\s*\\("],["Cas vide","isEmpty\\s*\\("],["Exception","throw\\s+new"]],
["Utilise Double et pas double dans les paramètres génériques.","Teste isEmpty avant de diviser.","La méthode average renvoie un double."]);
add(3,"University — héritage et polymorphisme",
"Modéliser les membres d'une université.",
["Person abstraite contient name et une méthode role() abstraite.","Student extends Person avec year.","Professor extends Person avec subject.","Directory stocke ArrayList<Person> et renvoie le nombre de Student."],
[["Student(\"Lina\",2).role()","Étudiant"],["Professor(\"Paul\",\"Java\").role()","Professeur"],["Directory avec deux étudiants et un prof","2 étudiants"]],
"import java.util.ArrayList;\nabstract class Person {\n}\nclass Student extends Person {\n}\nclass Professor extends Person {\n}\nclass Directory {\n}",
"import java.util.ArrayList;\nabstract class Person {\n    private String name;\n    public Person(String name) { this.name = name; }\n    public String getName() { return name; }\n    public abstract String role();\n}\nclass Student extends Person {\n    private int year;\n    public Student(String name, int year) { super(name); this.year = year; }\n    @Override public String role() { return \"Étudiant\"; }\n}\nclass Professor extends Person {\n    private String subject;\n    public Professor(String name, String subject) { super(name); this.subject = subject; }\n    @Override public String role() { return \"Professeur\"; }\n}\nclass Directory {\n    private ArrayList<Person> people = new ArrayList<>();\n    public void add(Person person) { people.add(person); }\n    public long students() { return people.stream().filter(p -> p instanceof Student).count(); }\n}",
[["Person abstraite","abstract\\s+class\\s+Person"],["Student hérite","class\\s+Student\\s+extends\\s+Person"],["Professor hérite","class\\s+Professor\\s+extends\\s+Person"],["super","super\\s*\\("],["Polymorphisme","ArrayList\\s*<\\s*Person\\s*>"],["role","role\\s*\\("],["Annuaire","class\\s+Directory"]],
["Une classe abstraite ne peut pas être instanciée directement.","Les constructeurs enfants appellent super(name).","Une liste de Person peut contenir des Student et Professor."]);
add(3,"Zoo — interfaces et classes abstraites",
"Faire vivre un zoo avec plusieurs comportements d'animaux.",
["Créer interface Feedable avec void feed().","Animal abstrait contient name et abstract String sound().","Lion et Parrot étendent Animal et implémentent Feedable.","Zoo contient ArrayList<Animal> et allSounds() concatène les cris."],
[["Lion(\"Simba\").sound()","Roar"],["Parrot(\"Rio\").sound()","Squawk"],["Zoo avec lion et perroquet","Roar, Squawk"]],
"import java.util.ArrayList;\ninterface Feedable {\n}\nabstract class Animal {\n}\nclass Lion extends Animal implements Feedable {\n}\nclass Parrot extends Animal implements Feedable {\n}\nclass Zoo {\n}",
"import java.util.ArrayList;\ninterface Feedable { void feed(); }\nabstract class Animal {\n    private String name;\n    public Animal(String name) { this.name = name; }\n    public String getName() { return name; }\n    public abstract String sound();\n}\nclass Lion extends Animal implements Feedable {\n    public Lion(String name) { super(name); }\n    public String sound() { return \"Roar\"; }\n    public void feed() { }\n}\nclass Parrot extends Animal implements Feedable {\n    public Parrot(String name) { super(name); }\n    public String sound() { return \"Squawk\"; }\n    public void feed() { }\n}\nclass Zoo {\n    private ArrayList<Animal> animals = new ArrayList<>();\n    public void add(Animal animal) { animals.add(animal); }\n    public String allSounds() {\n        ArrayList<String> sounds = new ArrayList<>();\n        for (Animal a : animals) sounds.add(a.sound());\n        return String.join(\", \", sounds);\n    }\n}",
[["Interface","interface\\s+Feedable"],["Animal abstrait","abstract\\s+class\\s+Animal"],["Lion","class\\s+Lion\\s+extends\\s+Animal\\s+implements\\s+Feedable"],["Parrot","class\\s+Parrot\\s+extends\\s+Animal\\s+implements\\s+Feedable"],["Zoo","class\\s+Zoo"],["ArrayList","ArrayList\\s*<\\s*Animal\\s*>"],["allSounds","allSounds\\s*\\("]],
["Une classe peut étendre Animal et implémenter Feedable.","Le polymorphisme permet d'appeler a.sound() sans connaître l'animal.","String.join permet d'assembler les cris avec une virgule."]);
add(3,"Hotel — réservations et disponibilité",
"Créer des chambres et empêcher les réservations en double.",
["Room contient number et booked privés.","Hotel possède ArrayList<Room>.","book(int number) réserve une chambre trouvée par numéro.","Une chambre déjà réservée ou absente provoque une exception; cancel libère la chambre."],
[["Réserver chambre 101","Réservée"],["Réserver 101 une seconde fois","Déjà réservée"],["Annuler puis réserver 101","Réservée"],["Réserver 999","Introuvable"]],
"import java.util.ArrayList;\nclass Room {\n}\nclass Hotel {\n}",
"import java.util.ArrayList;\nclass Room {\n    private int number;\n    private boolean booked;\n    public Room(int number) { this.number = number; }\n    public int getNumber() { return number; }\n    public boolean isBooked() { return booked; }\n    public void book() {\n        if (booked) throw new IllegalStateException(\"Déjà réservée\");\n        booked = true;\n    }\n    public void cancel() { booked = false; }\n}\nclass Hotel {\n    private ArrayList<Room> rooms = new ArrayList<>();\n    public void add(Room room) { rooms.add(room); }\n    public Room find(int number) {\n        for (Room r : rooms) if (r.getNumber() == number) return r;\n        throw new IllegalArgumentException(\"Introuvable\");\n    }\n    public void book(int number) { find(number).book(); }\n    public void cancel(int number) { find(number).cancel(); }\n}",
[["Chambre","class\\s+Room"],["Hôtel","class\\s+Hotel"],["Liste","ArrayList\\s*<\\s*Room\\s*>"],["book","book\\s*\\("],["cancel","cancel\\s*\\("],["Recherche","find\\s*\\("],["Exception","throw\\s+new"]],
["L'état de réservation appartient à chaque Room.","Sépare find, book et cancel.","Il faut empêcher une seconde réservation d'une chambre déjà occupée."]);
add(3,"ProjectBoard — synthèse finale",
"Construire un mini-gestionnaire de tâches avec priorité et avancement.",
["Task possède title, priority (1 à 5) et done, tous privés.","complete() marque une tâche terminée.","ProjectBoard contient ArrayList<Task>, add, completedCount et next().","next() renvoie la tâche non terminée de plus forte priorité; sinon exception."],
[["Tâches A priorité 2 et B priorité 5","next() = B"],["Après complete() sur B","next() = A"],["Toutes terminées","Aucune tâche disponible"]],
"import java.util.ArrayList;\nclass Task {\n}\nclass ProjectBoard {\n}",
"import java.util.ArrayList;\nclass Task {\n    private String title;\n    private int priority;\n    private boolean done;\n    public Task(String title, int priority) {\n        if (priority < 1 || priority > 5) throw new IllegalArgumentException(\"Priorité invalide\");\n        this.title = title; this.priority = priority;\n    }\n    public String getTitle() { return title; }\n    public int getPriority() { return priority; }\n    public boolean isDone() { return done; }\n    public void complete() { done = true; }\n}\nclass ProjectBoard {\n    private ArrayList<Task> tasks = new ArrayList<>();\n    public void add(Task task) { tasks.add(task); }\n    public long completedCount() { return tasks.stream().filter(Task::isDone).count(); }\n    public Task next() {\n        Task best = null;\n        for (Task task : tasks) {\n            if (!task.isDone() && (best == null || task.getPriority() > best.getPriority())) best = task;\n        }\n        if (best == null) throw new IllegalStateException(\"Aucune tâche disponible\");\n        return best;\n    }\n}",
[["Task","class\\s+Task"],["ProjectBoard","class\\s+ProjectBoard"],["Priorité","getPriority\\s*\\("],["Liste","ArrayList\\s*<\\s*Task\\s*>"],["Terminer","complete\\s*\\("],["Compter","completedCount\\s*\\("],["Prochaine tâche","next\\s*\\("],["Exceptions","throw\\s+new"]],
["La priorité la plus élevée est 5.","Parcours les tâches et ignore celles déjà terminées.","Pour garder le meilleur candidat, utilise une variable best initialisée à null."]);
const lessons=[
["Classes et objets","Une classe définit les attributs et méthodes. Un objet est une instance de cette classe.","class Student {\n    String name;\n    void hello() { System.out.println(\"Bonjour \" + name); }\n}\nStudent s = new Student();\ns.name = \"Lina\";"],
["Constructeurs et this","Le constructeur porte le nom de la classe et initialise un objet. this désigne l'objet courant.","class User {\n    private String name;\n    User(String name) { this.name = name; }\n}"],
["Encapsulation, getters et setters","private interdit l'accès direct depuis l'extérieur. Les getters lisent et les setters valident les modifications.","private int age;\npublic int getAge() { return age; }\npublic void setAge(int age) {\n    if (age < 0) throw new IllegalArgumentException();\n    this.age = age;\n}"],
["List, ArrayList et boucles","Une liste stocke une collection dynamique d'objets. Les génériques déterminent le type d'éléments.","import java.util.*;\nList<String> names = new ArrayList<>();\nnames.add(\"Lina\");\nfor (String name : names) System.out.println(name);"],
["Exceptions","throw crée une exception. try/catch permet de l'intercepter. throws annonce une exception propagée.","try {\n    if (amount < 0) throw new IllegalArgumentException(\"Montant\");\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}"],
["extends, super et héritage","extends permet à une classe enfant de réutiliser et spécialiser une classe parent.","class Animal { Animal(String name) {} }\nclass Cat extends Animal {\n    Cat(String name) { super(name); }\n}"],
["implements et interfaces","Une interface est un contrat : chaque classe qui l'implémente fournit ses méthodes.","interface Switchable { void turnOn(); }\nclass Lamp implements Switchable {\n    public void turnOn() { System.out.println(\"ON\"); }\n}"],
["Polymorphisme et @Override","Une référence de type parent peut viser un objet enfant. La méthode appelée dépend du type réel de l'objet.","class Animal { String sound() { return \"...\"; } }\nclass Dog extends Animal {\n    @Override String sound() { return \"Woof\"; }\n}\nAnimal a = new Dog();\nSystem.out.println(a.sound()); // Woof"],
["abstract et classes abstraites","Une classe abstraite ne peut pas être instanciée, et peut imposer des méthodes aux sous-classes.","abstract class Shape { abstract double area(); }\nclass Square extends Shape {\n    double side;\n    double area() { return side * side; }\n}"],
["static et final","static appartient à la classe plutôt qu'à l'objet. final empêche de réaffecter une variable.","class Counter {\n    static int count = 0;\n    final int id;\n    Counter(int id) { this.id = id; count++; }\n}"],
["Composition d'objets","La composition exprime un lien possède-un entre objets, à la différence de l'héritage est-un.","class Engine { void start() {} }\nclass Car {\n    private Engine engine = new Engine();\n    void start() { engine.start(); }\n}"],
["UML et relations","En UML, une flèche de généralisation représente extends ; une réalisation représente implements ; une association relie deux classes.","Animal <|-- Dog    // héritage\nSwitchable <|.. Lamp // interface\nOrder --> OrderLine  // association"]
];
const quiz=[
["Quel mot-clé permet d'hériter d'une classe ?",["extends","implements","import"],0,"extends crée une relation d'héritage entre deux classes."],
["Que fait super(...) dans le constructeur enfant ?",["Crée une liste","Appelle le constructeur parent","Intercepte une exception"],1,"super(...) invoque le constructeur de la classe mère."],
["Pour comparer le contenu de deux String, on utilise…",["==",".equals()","="],1,"equals compare le contenu; == compare des références."],
["Que vaut 20 / 100 en Java avec deux int ?",["0.2","0","20"],1,"La division de deux int tronque la partie décimale."],
["Quelle déclaration est correcte ?",["List<int> values","List<Integer> values","ArrayList<> values"],1,"Les génériques utilisent des types objets, Integer et pas int."],
["Une méthode de classe abstraite sans corps s'écrit…",["abstract","static","final"],0,"abstract impose une implémentation dans la sous-classe concrète."],
["Que garantit implements ?",["Un constructeur hérité","L'implémentation d'un contrat","Une exception capturée"],1,"Une classe concrète doit fournir les méthodes abstraites de son interface."],
["Que contient e.getMessage() ?",["La pile d'appels","Le message de l'exception","Le nom du fichier"],1,"getMessage renvoie le texte associé à l'exception."],
["Un attribut private est accessible directement…",["Depuis toute classe","Uniquement dans sa classe","Seulement depuis main"],1,"Il est encapsulé dans la classe."],
["Que fait @Override ?",["Vérifie qu'une méthode redéfinit une méthode héritée","Crée un objet","Déclare une interface"],0,"Le compilateur vérifie la cohérence de la redéfinition."],
["Quel type de relation correspond à une voiture qui possède un moteur ?",["Héritage","Composition","Interface"],1,"La voiture possède un moteur; elle n'est pas un moteur."],
["Que retourne ArrayList.size() ?",["Le nombre d'éléments","La taille mémoire en octets","Le dernier indice"],0,"size() retourne le nombre d'éléments présents."]
];
exercises.forEach((e,i)=>e.context=["Une boutique en ligne souhaite gérer ses produits. Chaque article possède un nom et un prix. Lors des soldes, le vendeur applique un pourcentage de remise : le prix enregistré doit être mis à jour. Le client peut ensuite consulter le nouveau prix.","Une entreprise gère les salaires de ses employés. Les responsables touchent un salaire de base et une prime. Le service RH doit pouvoir consulter le salaire total sans dupliquer la logique commune aux employés.","Un logiciel de dessin manipule des rectangles et des cercles. Chaque forme sait calculer sa propre aire. Lorsque plusieurs formes sont sélectionnées, le logiciel calcule leur surface totale sans connaître leur type concret.","Une banque veut gérer les comptes de ses clients. Lors d'un dépôt, le solde augmente ; lors d'un retrait, il diminue. Un transfert déplace de l'argent entre deux comptes existants. Si le solde est insuffisant, l'opération est refusée.","Une bibliothèque enregistre des livres et des magazines. Les lecteurs peuvent emprunter les livres puis les rendre. Un livre déjà emprunté ne peut pas être emprunté une deuxième fois. Le bibliothécaire souhaite connaître le nombre de documents et les emprunts en cours.","Un simulateur de conduite gère la vitesse d'un véhicule. Lorsque le conducteur accélère, la vitesse augmente. Lorsqu'il freine, elle diminue sans jamais passer sous zéro.","Un magasin suit ses stocks par référence. À la réception d'un article, il est ajouté à l'inventaire. Le responsable recherche ensuite les quantités disponibles. Une référence inconnue ou dupliquée doit être signalée.","Une application doit prévenir ses utilisateurs par SMS et par e-mail. Chaque canal formate le message à sa manière. Une même opération doit permettre d'envoyer le message à plusieurs canaux.","Un cabinet médical organise ses rendez-vous. Deux rendez-vous peuvent se suivre mais ne doivent pas se chevaucher. Lorsqu'un créneau est proposé, le planning vérifie sa disponibilité avant de l'enregistrer.","Un site marchand calcule les factures à partir de lignes de commande. Chaque ligne représente un article et une quantité. Le client peut bénéficier d'une remise sur le montant total.","Une station météo reçoit des mesures successives. Les valeurs aberrantes sont refusées. À tout moment, l'opérateur peut demander la moyenne des mesures enregistrées ; aucune moyenne ne peut être calculée si la liste est vide.","Une université tient un annuaire des étudiants et des enseignants. Chaque personne a un rôle différent. Le secrétariat souhaite enregistrer tous les membres dans une collection commune et compter les étudiants.","Un zoo gère plusieurs espèces d'animaux. Chaque espèce produit un cri particulier et peut être nourrie. Le soigneur veut consulter les cris de tous les animaux sans traiter chaque espèce séparément.","Un hôtel reçoit des demandes de réservation. Une chambre disponible peut être réservée, puis libérée lors d'une annulation. Une nouvelle réservation d'une chambre occupée ou inconnue doit être refusée.","Une équipe utilise un tableau de tâches. Chaque tâche possède une priorité et peut être terminée. Lorsqu'un membre demande la prochaine tâche, le programme choisit la tâche non terminée de priorité maximale."][i]);
quiz.push(...[["Quel est le type de retour d'un constructeur ?",["void","Le type de la classe","Aucun type de retour"],2,"Un constructeur ne déclare aucun type de retour."],["Que désigne this ?",["L'objet courant","La classe mère","Une variable statique"],0,"this désigne l'instance courante."],["Quelle instruction instancie une classe User ?",["User()","new User()","class User"],1,"new crée une instance."],["Un setter doit-il toujours accepter toutes les valeurs ?",["Oui","Non, il peut valider","Seulement les String"],1,"Il peut protéger les invariants de l'objet."],["Quel est le premier indice d'une ArrayList ?",["0","1","-1"],0,"Les indices commencent à zéro."],["Quelle méthode ajoute un élément à une liste ?",["put()","add()","push()"],1,"List.add ajoute un élément."],["Que retourne list.get(0) ?",["La taille","Le premier élément","Le dernier élément"],1,"get accède à un indice."],["Quelle méthode vérifie une liste vide ?",["empty()","isEmpty()","size(0)"],1,"isEmpty renvoie un boolean."],["Que signifie static pour une méthode ?",["Elle appartient à la classe","Elle est privée","Elle ne retourne rien"],0,"Une méthode statique appartient à la classe."],["Peut-on instancier une classe abstraite ?",["Oui","Non","Uniquement avec static"],1,"Il faut instancier une sous-classe concrète."],["Une classe Java peut étendre combien de classes directement ?",["Une","Deux","Autant que nécessaire"],0,"Java utilise l'héritage simple de classes."],["Une classe peut implémenter plusieurs interfaces ?",["Oui","Non","Seulement si abstraite"],0,"Plusieurs interfaces peuvent être implémentées."],["Que signifie void ?",["Retourne null","Ne retourne aucune valeur","Retourne zéro"],1,"void indique l'absence de valeur retournée."],["Quel mot-clé lance une exception ?",["throws","throw","catch"],1,"throw lance une instance d'exception."],["Quel bloc intercepte une exception ?",["try","catch","finally"],1,"catch traite une exception compatible."],["Que fait finally normalement ?",["S'exécute après try/catch","S'exécute avant try","Déclare une exception"],0,"finally s'exécute normalement après try/catch."],["Que vaut 7 / 2 avec deux int ?",["3","3.5","4"],0,"La division entière tronque."],["Que vaut 7 / 2.0 ?",["3","3.5","4"],1,"La division flottante conserve les décimales."],["Quel type convient à une liste de décimaux ?",["List<double>","List<Double>","List<decimal>"],1,"Les génériques nécessitent des types référence."],["Quel opérateur teste le type réel d'un objet ?",["typeof","instanceof","extends"],1,"instanceof teste la compatibilité de type."],["Que signifie final sur une variable ?",["Elle ne peut plus être réaffectée","Elle est publique","Elle est toujours statique"],0,"final interdit une nouvelle affectation."],["Une méthode final peut-elle être redéfinie ?",["Oui","Non","Seulement avec super"],1,"final interdit la redéfinition."],["Que signifie surcharge de méthode ?",["Même nom, paramètres différents","Même signature dans une sous-classe","Une méthode trop longue"],0,"La surcharge distingue les signatures par leurs paramètres."],["Que signifie redéfinition ?",["Modifier le comportement d'une méthode héritée","Changer un attribut privé","Créer un constructeur"],0,"La redéfinition fournit une implémentation dans la sous-classe."],["Quelle syntaxe est valide pour une boucle for-each ?",["for (String s : names)","for (String : names)","for (names : String s)"],0,"Il faut un type, une variable et la collection."],["Que vaut new ArrayList<String>().size() ?",["0","1","null"],0,"Une nouvelle liste est vide."],["Que se passe-t-il avec get(0) sur une liste vide ?",["Retourne null","Exception d'indice","Retourne zéro"],1,"L'indice 0 n'existe pas."],["Quelle méthode retire tous les éléments d'une liste ?",["delete()","clear()","removeAll() sans argument"],1,"clear vide la liste."],["Quelle méthode teste la présence d'un élément ?",["contains()","has()","find()"],0,"contains utilise l'égalité des éléments."],["Quel est le résultat de \"abc\".length() ?",["2","3","4"],1,"La chaîne comporte trois caractères."],["Que signifie null pour une référence ?",["Aucun objet référencé","Un objet vide","Un nombre zéro"],0,"null ne désigne aucun objet."],["Appeler une méthode d'instance sur null provoque généralement…",["NullPointerException","IOException","Aucune erreur"],0,"Il n'existe pas d'objet sur lequel appeler la méthode."],["Quel modificateur rend un membre accessible partout ?",["private","public","final"],1,"public permet l'accès depuis les autres classes accessibles."],["Une sous-classe peut-elle accéder directement à un attribut private du parent ?",["Oui","Non","Seulement avec this"],1,"Il faut passer par une méthode accessible du parent."],["Quel mot-clé appelle une méthode de la classe mère ?",["this","super","parent"],1,"super.method() appelle l'implémentation parent."],["Quel est le rôle de toString() ?",["Représenter un objet sous forme de texte","Créer un objet","Comparer des objets"],0,"toString fournit une représentation textuelle."],["Une interface peut-elle servir de type de référence ?",["Oui","Non","Seulement dans une liste"],0,"Une référence d'interface peut viser une instance qui l'implémente."],["Animal a = new Dog(); a.sound() appelle quelle version si Dog la redéfinit ?",["Animal","Dog","Aucune"],1,"Le dispatch dynamique choisit Dog."],["Quel est le rôle d'un import ?",["Rendre un nom de type accessible sans qualification complète","Créer une classe","Exécuter une méthode"],0,"import facilite l'utilisation de types d'autres packages."],["Quel package contient ArrayList ?",["java.io","java.util","java.lang"],1,"ArrayList appartient à java.util."],["Une exception IllegalArgumentException indique généralement…",["Un argument invalide","Un fichier manquant","Une liste toujours vide"],0,"Elle signale un argument non acceptable."],["Une exception IllegalStateException indique généralement…",["Un état incompatible avec l'opération","Une erreur de syntaxe","Un import manquant"],0,"L'état courant ne permet pas l'opération."],["Que fait return dans une méthode ?",["Termine la méthode et peut retourner une valeur","Redémarre la boucle","Crée un objet"],0,"return termine l'exécution de la méthode."],["Quel type renvoie une méthode isAvailable() typique ?",["String","boolean","void"],1,"Une méthode prédicat renvoie généralement boolean."],["Quel choix respecte l'encapsulation ?",["Attribut public modifié partout","Attribut private et méthode de modification contrôlée","Toutes les variables static"],1,"L'encapsulation contrôle l'accès à l'état."],["Quelle relation UML correspond à extends ?",["Généralisation","Réalisation","Dépendance uniquement"],0,"L'héritage est une généralisation."],["Quelle relation UML correspond à implements ?",["Composition","Réalisation","Généralisation de classe"],1,"Une classe réalise une interface."],["Dans une composition forte, le tout possède…",["Des parties liées à son cycle de vie","Une classe mère","Uniquement des méthodes statiques"],0,"La composition représente une relation tout-partie forte."]]);
const exerciseSpecs=[
  {
    "parts": [
      [
        "Classe Product et attributs",
        "Déclarer les attributs privés name : String et price : double."
      ],
      [
        "Constructeur",
        "Créer Product(String name, double price) pour initialiser les deux attributs."
      ],
      [
        "Accesseurs et modification",
        "Implémenter String getName(), double getPrice() et void setPrice(double price). Refuser un prix négatif dans le setter."
      ],
      [
        "Remise",
        "Implémenter void applyDiscount(int percentage). Modifier le prix de l’objet et refuser un pourcentage hors de [0, 100] avec IllegalArgumentException."
      ]
    ],
    "formulas": [
      "Prix après remise = prix initial × (1 − pourcentage / 100)"
    ],
    "classes": [
      [
        "Product",
        [
          "- name : String",
          "- price : double"
        ],
        [
          "+ Product(name : String, price : double)",
          "+ getName() : String",
          "+ getPrice() : double",
          "+ setPrice(price : double) : void",
          "+ applyDiscount(percentage : int) : void"
        ]
      ]
    ],
    "rels": []
  },
  {
    "parts": [
      [
        "Classe Employee",
        "Déclarer name : String et salary : double en private. Créer le constructeur Employee(String name, double salary), getName() et getSalary()."
      ],
      [
        "Classe Manager",
        "Faire hériter Manager de Employee. Ajouter bonus : double privé et le constructeur Manager(String name, double salary, double bonus). Initialiser la partie héritée avec super."
      ],
      [
        "Redéfinition du salaire",
        "Redéfinir double getSalary() pour renvoyer le salaire de base augmenté de la prime."
      ],
      [
        "Affichage",
        "Redéfinir String toString() pour obtenir « nom : salaire total », par exemple Bob : 3500.0."
      ]
    ],
    "formulas": [
      "Salaire total = salaire de base + bonus"
    ],
    "classes": [
      [
        "Employee",
        [
          "- name : String",
          "- salary : double"
        ],
        [
          "+ Employee(name : String, salary : double)",
          "+ getName() : String",
          "+ getSalary() : double"
        ]
      ],
      [
        "Manager",
        [
          "- bonus : double"
        ],
        [
          "+ Manager(name : String, salary : double, bonus : double)",
          "+ getSalary() : double",
          "+ toString() : String"
        ]
      ]
    ],
    "rels": [
      [
        "Manager",
        "Employee",
        "inherit"
      ]
    ]
  },
  {
    "parts": [
      [
        "Interface Shape",
        "Définir l’interface Shape avec double getArea() et String getName()."
      ],
      [
        "Classe Rectangle",
        "Implémenter Shape. Déclarer width et height (double, private). Créer Rectangle(double width, double height), getArea() et getName() qui renvoie \"Rectangle\"."
      ],
      [
        "Classe Circle",
        "Implémenter Shape. Déclarer radius (double, private). Créer Circle(double radius), getArea() et getName() qui renvoie \"Circle\"."
      ],
      [
        "Classe Main : polymorphisme",
        "Créer public static double totalArea(Shape[] shapes). Parcourir le tableau et additionner les aires, sans distinguer le type concret de chaque forme."
      ]
    ],
    "formulas": [
      "Aire du rectangle = width × height",
      "Aire du cercle = π × radius² (utiliser Math.PI)",
      "Aire totale = somme des aires de toutes les formes"
    ],
    "classes": [
      [
        "«interface» Shape",
        [],
        [
          "+ getArea() : double",
          "+ getName() : String"
        ]
      ],
      [
        "Rectangle",
        [
          "- width : double",
          "- height : double"
        ],
        [
          "+ Rectangle(width : double, height : double)",
          "+ getArea() : double",
          "+ getName() : String"
        ]
      ],
      [
        "Circle",
        [
          "- radius : double"
        ],
        [
          "+ Circle(radius : double)",
          "+ getArea() : double",
          "+ getName() : String"
        ]
      ],
      [
        "Main",
        [],
        [
          "+ totalArea(shapes : Shape[]) : double {static}"
        ]
      ]
    ],
    "rels": [
      [
        "Rectangle",
        "«interface» Shape",
        "realize"
      ],
      [
        "Circle",
        "«interface» Shape",
        "realize"
      ],
      [
        "Main",
        "«interface» Shape",
        "depend"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe BankAccount",
        "Déclarer id : int, owner : String et balance : double privés. Créer le constructeur et les getters getId(), getOwner() et getBalance()."
      ],
      [
        "Dépôt et retrait",
        "Créer void deposit(double amount) et void withdraw(double amount). Refuser un montant non positif (\"Montant invalide\") et un retrait dépassant le solde (\"Solde insuffisant\")."
      ],
      [
        "Classe Bank",
        "Déclarer une ArrayList<BankAccount> privée. Implémenter addAccount(BankAccount account) (refuser les identifiants dupliqués), int size() et BankAccount findAccount(int id). Si aucun compte ne correspond, lever IllegalArgumentException(\"Compte introuvable\")."
      ],
      [
        "Transfert",
        "Implémenter void transfer(int from, int to, double amount). Rechercher les deux comptes avant de débiter la source et créditer la destination."
      ]
    ],
    "formulas": [
      "Solde après dépôt = solde + montant",
      "Solde après retrait = solde − montant",
      "Transfert : débit de la source, crédit du destinataire du même montant"
    ],
    "classes": [
      [
        "BankAccount",
        [
          "- id : int",
          "- owner : String",
          "- balance : double"
        ],
        [
          "+ BankAccount(id : int, owner : String, balance : double)",
          "+ getId() : int",
          "+ getOwner() : String",
          "+ getBalance() : double",
          "+ deposit(amount : double) : void",
          "+ withdraw(amount : double) : void"
        ]
      ],
      [
        "Bank",
        [
          "- accounts : ArrayList<BankAccount>"
        ],
        [
          "+ addAccount(account : BankAccount) : void",
          "+ size() : int",
          "+ findAccount(id : int) : BankAccount",
          "+ transfer(from : int, to : int, amount : double) : void"
        ]
      ]
    ],
    "rels": [
      [
        "Bank",
        "BankAccount",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Interface Borrowable",
        "Définir les méthodes void borrow() et void giveBack()."
      ],
      [
        "Classe abstraite Document",
        "Déclarer title : String et pages : int en private. Créer Document(String title, int pages), getTitle() et getPages()."
      ],
      [
        "Classe Book",
        "Étendre Document et implémenter Borrowable. Déclarer borrowed : boolean privé (false initialement). Créer Book(String title, int pages), boolean isBorrowed(), borrow() et giveBack(). Refuser un second emprunt avec IllegalStateException(\"Déjà emprunté\")."
      ],
      [
        "Classe Magazine",
        "Étendre Document et fournir Magazine(String title, int pages). Un magazine n’est pas empruntable dans ce sujet."
      ],
      [
        "Classe Library",
        "Déclarer une ArrayList<Document> privée. Implémenter void add(Document document), int count(), long countBooks() et long countBorrowed(). Compter seulement les livres pour les deux dernières méthodes ; countBorrowed() ne compte que les livres empruntés."
      ]
    ],
    "formulas": [
      "Nombre de documents = taille de la collection",
      "Nombre de livres empruntés = nombre de Book dont isBorrowed() est vrai"
    ],
    "classes": [
      [
        "«interface» Borrowable",
        [],
        [
          "+ borrow() : void",
          "+ giveBack() : void"
        ]
      ],
      [
        "«abstract» Document",
        [
          "- title : String",
          "- pages : int"
        ],
        [
          "+ Document(title : String, pages : int)",
          "+ getTitle() : String",
          "+ getPages() : int"
        ]
      ],
      [
        "Book",
        [
          "- borrowed : boolean"
        ],
        [
          "+ Book(title : String, pages : int)",
          "+ isBorrowed() : boolean",
          "+ borrow() : void",
          "+ giveBack() : void"
        ]
      ],
      [
        "Magazine",
        [],
        [
          "+ Magazine(title : String, pages : int)"
        ]
      ],
      [
        "Library",
        [
          "- documents : ArrayList<Document>"
        ],
        [
          "+ add(document : Document) : void",
          "+ count() : int",
          "+ countBooks() : long",
          "+ countBorrowed() : long"
        ]
      ]
    ],
    "rels": [
      [
        "Book",
        "«abstract» Document",
        "inherit"
      ],
      [
        "Magazine",
        "«abstract» Document",
        "inherit"
      ],
      [
        "Book",
        "«interface» Borrowable",
        "realize"
      ],
      [
        "Library",
        "«abstract» Document",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe Vehicle",
        "Déclarer model : String et speed : int privés. Créer Vehicle(String model) avec speed initialisé à 0, getModel() et getSpeed()."
      ],
      [
        "Accélération",
        "Implémenter void accelerate(int amount). Refuser une valeur négative par IllegalArgumentException."
      ],
      [
        "Freinage",
        "Implémenter void brake(int amount). Refuser une valeur négative ; la vitesse ne doit jamais devenir inférieure à zéro."
      ]
    ],
    "formulas": [
      "Vitesse après accélération = vitesse + amount",
      "Vitesse après freinage = max(0, vitesse − amount)"
    ],
    "classes": [
      [
        "Vehicle",
        [
          "- model : String",
          "- speed : int"
        ],
        [
          "+ Vehicle(model : String)",
          "+ getModel() : String",
          "+ getSpeed() : int",
          "+ accelerate(amount : int) : void",
          "+ brake(amount : int) : void"
        ]
      ]
    ],
    "rels": []
  },
  {
    "parts": [
      [
        "Classe Item",
        "Déclarer sku : String et quantity : int privés. Créer Item(String sku, int quantity), getSku() et getQuantity(). Refuser une quantité négative."
      ],
      [
        "Classe Inventory",
        "Déclarer une ArrayList<Item> privée, initialement vide. Créer int count() et void add(Item item) ; refuser une référence déjà présente (\"Doublon\")."
      ],
      [
        "Recherche",
        "Implémenter Item find(String sku). Comparer les références par leur contenu et lever IllegalArgumentException(\"Article introuvable\") si l’article est absent."
      ]
    ],
    "formulas": [],
    "classes": [
      [
        "Item",
        [
          "- sku : String",
          "- quantity : int"
        ],
        [
          "+ Item(sku : String, quantity : int)",
          "+ getSku() : String",
          "+ getQuantity() : int"
        ]
      ],
      [
        "Inventory",
        [
          "- items : ArrayList<Item>"
        ],
        [
          "+ add(item : Item) : void",
          "+ find(sku : String) : Item",
          "+ count() : int"
        ]
      ]
    ],
    "rels": [
      [
        "Inventory",
        "Item",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Interface Notifier",
        "Déclarer String send(String message)."
      ],
      [
        "Classes EmailNotifier et SmsNotifier",
        "Implémenter Notifier dans les deux classes. send() renvoie respectivement \"Email : \" + message et \"SMS : \" + message."
      ],
      [
        "Classe Dispatcher",
        "Créer public static String[] sendAll(Notifier[] services, String message). Renvoyer un tableau de même taille contenant, dans l’ordre, le résultat de chaque send()."
      ]
    ],
    "formulas": [],
    "classes": [
      [
        "«interface» Notifier",
        [],
        [
          "+ send(message : String) : String"
        ]
      ],
      [
        "EmailNotifier",
        [],
        [
          "+ send(message : String) : String"
        ]
      ],
      [
        "SmsNotifier",
        [],
        [
          "+ send(message : String) : String"
        ]
      ],
      [
        "Dispatcher",
        [],
        [
          "+ sendAll(services : Notifier[], message : String) : String[] {static}"
        ]
      ]
    ],
    "rels": [
      [
        "EmailNotifier",
        "«interface» Notifier",
        "realize"
      ],
      [
        "SmsNotifier",
        "«interface» Notifier",
        "realize"
      ],
      [
        "Dispatcher",
        "«interface» Notifier",
        "depend"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe Appointment",
        "Déclarer start et end (int, private). Créer Appointment(int start, int end), getStart() et getEnd(). Refuser les horaires invalides."
      ],
      [
        "Classe Schedule",
        "Déclarer une ArrayList<Appointment> privée. Créer int size() et void add(Appointment a)."
      ],
      [
        "Contrôle des conflits",
        "Avant d’ajouter, vérifier le chevauchement avec chaque rendez-vous existant. En cas de conflit, lever IllegalStateException(\"Conflit\"). Les créneaux contigus sont autorisés."
      ]
    ],
    "formulas": [
      "Horaire valide : 0 ≤ start < end ≤ 24",
      "Chevauchement : début A < fin B ET fin A > début B"
    ],
    "classes": [
      [
        "Appointment",
        [
          "- start : int",
          "- end : int"
        ],
        [
          "+ Appointment(start : int, end : int)",
          "+ getStart() : int",
          "+ getEnd() : int"
        ]
      ],
      [
        "Schedule",
        [
          "- slots : ArrayList<Appointment>"
        ],
        [
          "+ add(a : Appointment) : void",
          "+ size() : int"
        ]
      ]
    ],
    "rels": [
      [
        "Schedule",
        "Appointment",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe OrderLine",
        "Déclarer label : String, unitPrice : double, quantity : int privés. Créer le constructeur et double subtotal(). Refuser prix négatif ou quantité non positive."
      ],
      [
        "Classe Order",
        "Déclarer une ArrayList<OrderLine> privée. Implémenter void addLine(OrderLine line) et double total()."
      ],
      [
        "Remise sur la commande",
        "Implémenter double discountedTotal(int percent). Refuser un pourcentage hors de [0, 100] ; renvoyer le montant réduit sans modifier les lignes."
      ]
    ],
    "formulas": [
      "Sous-total = prix unitaire × quantité",
      "Total = somme des sous-totaux",
      "Total remisé = total × (1 − pourcentage / 100)"
    ],
    "classes": [
      [
        "OrderLine",
        [
          "- label : String",
          "- unitPrice : double",
          "- quantity : int"
        ],
        [
          "+ OrderLine(label : String, unitPrice : double, quantity : int)",
          "+ subtotal() : double"
        ]
      ],
      [
        "Order",
        [
          "- lines : ArrayList<OrderLine>"
        ],
        [
          "+ addLine(line : OrderLine) : void",
          "+ total() : double",
          "+ discountedTotal(percent : int) : double"
        ]
      ]
    ],
    "rels": [
      [
        "Order",
        "OrderLine",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe TemperatureSensor",
        "Déclarer id : String et readings : ArrayList<Double> privés. Créer TemperatureSensor(String id)."
      ],
      [
        "Enregistrement",
        "Implémenter void addReading(double value). Refuser les valeurs non finies et celles hors de [-100, 200] par IllegalArgumentException."
      ],
      [
        "Moyenne",
        "Implémenter double average(). Si aucune mesure n’est présente, lever IllegalStateException(\"Aucune mesure\"). Sinon, calculer la moyenne."
      ]
    ],
    "formulas": [
      "Moyenne = somme des mesures / nombre de mesures"
    ],
    "classes": [
      [
        "TemperatureSensor",
        [
          "- id : String",
          "- readings : ArrayList<Double>"
        ],
        [
          "+ TemperatureSensor(id : String)",
          "+ addReading(value : double) : void",
          "+ average() : double"
        ]
      ]
    ],
    "rels": []
  },
  {
    "parts": [
      [
        "Classe abstraite Person",
        "Déclarer name : String privé, Person(String name), String getName() et la méthode abstraite String role()."
      ],
      [
        "Classe Student",
        "Étendre Person, ajouter year : int privé, Student(String name, int year) et redéfinir role() pour renvoyer \"Étudiant\"."
      ],
      [
        "Classe Professor",
        "Étendre Person, ajouter subject : String privé, Professor(String name, String subject) et redéfinir role() pour renvoyer \"Professeur\"."
      ],
      [
        "Classe Directory",
        "Déclarer une ArrayList<Person> privée. Créer void add(Person person) et long students() pour compter les Student."
      ]
    ],
    "formulas": [],
    "classes": [
      [
        "«abstract» Person",
        [
          "- name : String"
        ],
        [
          "+ Person(name : String)",
          "+ getName() : String",
          "+ role() : String {abstract}"
        ]
      ],
      [
        "Student",
        [
          "- year : int"
        ],
        [
          "+ Student(name : String, year : int)",
          "+ role() : String"
        ]
      ],
      [
        "Professor",
        [
          "- subject : String"
        ],
        [
          "+ Professor(name : String, subject : String)",
          "+ role() : String"
        ]
      ],
      [
        "Directory",
        [
          "- people : ArrayList<Person>"
        ],
        [
          "+ add(person : Person) : void",
          "+ students() : long"
        ]
      ]
    ],
    "rels": [
      [
        "Student",
        "«abstract» Person",
        "inherit"
      ],
      [
        "Professor",
        "«abstract» Person",
        "inherit"
      ],
      [
        "Directory",
        "«abstract» Person",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Interface Feedable",
        "Déclarer void feed()."
      ],
      [
        "Classe abstraite Animal",
        "Déclarer name : String privé, Animal(String name), getName() et abstract String sound()."
      ],
      [
        "Classes Lion et Parrot",
        "Étendre Animal et implémenter Feedable. Créer les constructeurs correspondants. sound() renvoie \"Roar\" pour Lion et \"Squawk\" pour Parrot. Fournir feed() ; aucun effet particulier n’est imposé."
      ],
      [
        "Classe Zoo",
        "Déclarer une ArrayList<Animal> privée. Créer void add(Animal animal) et String allSounds() qui concatène les cris dans l’ordre d’ajout, séparés par une virgule et une espace."
      ]
    ],
    "formulas": [],
    "classes": [
      [
        "«interface» Feedable",
        [],
        [
          "+ feed() : void"
        ]
      ],
      [
        "«abstract» Animal",
        [
          "- name : String"
        ],
        [
          "+ Animal(name : String)",
          "+ getName() : String",
          "+ sound() : String {abstract}"
        ]
      ],
      [
        "Lion",
        [],
        [
          "+ Lion(name : String)",
          "+ sound() : String",
          "+ feed() : void"
        ]
      ],
      [
        "Parrot",
        [],
        [
          "+ Parrot(name : String)",
          "+ sound() : String",
          "+ feed() : void"
        ]
      ],
      [
        "Zoo",
        [
          "- animals : ArrayList<Animal>"
        ],
        [
          "+ add(animal : Animal) : void",
          "+ allSounds() : String"
        ]
      ]
    ],
    "rels": [
      [
        "Lion",
        "«abstract» Animal",
        "inherit"
      ],
      [
        "Parrot",
        "«abstract» Animal",
        "inherit"
      ],
      [
        "Lion",
        "«interface» Feedable",
        "realize"
      ],
      [
        "Parrot",
        "«interface» Feedable",
        "realize"
      ],
      [
        "Zoo",
        "«abstract» Animal",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe Room",
        "Déclarer number : int et booked : boolean privés. Créer Room(int number), getNumber(), isBooked(), void book() et void cancel(). Une chambre est disponible au départ."
      ],
      [
        "Gestion de l’état",
        "book() marque la chambre réservée ; si elle l’est déjà, lever IllegalStateException(\"Déjà réservée\"). cancel() la rend disponible."
      ],
      [
        "Classe Hotel",
        "Déclarer une ArrayList<Room> privée. Implémenter void add(Room room), Room find(int number), void book(int number) et void cancel(int number). Refuser un numéro absent (\"Introuvable\")."
      ]
    ],
    "formulas": [],
    "classes": [
      [
        "Room",
        [
          "- number : int",
          "- booked : boolean"
        ],
        [
          "+ Room(number : int)",
          "+ getNumber() : int",
          "+ isBooked() : boolean",
          "+ book() : void",
          "+ cancel() : void"
        ]
      ],
      [
        "Hotel",
        [
          "- rooms : ArrayList<Room>"
        ],
        [
          "+ add(room : Room) : void",
          "+ find(number : int) : Room",
          "+ book(number : int) : void",
          "+ cancel(number : int) : void"
        ]
      ]
    ],
    "rels": [
      [
        "Hotel",
        "Room",
        "assoc",
        "0..*"
      ]
    ]
  },
  {
    "parts": [
      [
        "Classe Task",
        "Déclarer title : String, priority : int et done : boolean privés. Créer Task(String title, int priority), getTitle(), getPriority(), isDone() et void complete(). La priorité doit être entre 1 et 5 ; la tâche est initialement non terminée."
      ],
      [
        "Classe ProjectBoard",
        "Déclarer une ArrayList<Task> privée. Créer void add(Task task) et long completedCount()."
      ],
      [
        "Choix de la prochaine tâche",
        "Implémenter Task next() : renvoyer la tâche non terminée ayant la priorité la plus élevée. À priorité égale, conserver la première rencontrée. Si aucune tâche n’est disponible, lever IllegalStateException(\"Aucune tâche disponible\")."
      ]
    ],
    "formulas": [
      "Priorité maximale = max des priorités des tâches non terminées",
      "Nombre de tâches terminées = nombre de tâches dont isDone() est vrai"
    ],
    "classes": [
      [
        "Task",
        [
          "- title : String",
          "- priority : int",
          "- done : boolean"
        ],
        [
          "+ Task(title : String, priority : int)",
          "+ getTitle() : String",
          "+ getPriority() : int",
          "+ isDone() : boolean",
          "+ complete() : void"
        ]
      ],
      [
        "ProjectBoard",
        [
          "- tasks : ArrayList<Task>"
        ],
        [
          "+ add(task : Task) : void",
          "+ completedCount() : long",
          "+ next() : Task"
        ]
      ]
    ],
    "rels": [
      [
        "ProjectBoard",
        "Task",
        "assoc",
        "0..*"
      ]
    ]
  }
];
exercises.forEach((e,i)=>Object.assign(e,exerciseSpecs[i]));
window.JavaPOOData={exercises:exercises,lessons:lessons,quiz:quiz};
})();
