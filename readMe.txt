A Revoir

MiddleWare: 1h45 + 2h08
Les differents types de MiddleWare en express 

Initialisation du projet

>> Node app.js

output << Hello the world !!

Install Express js

>> npm install express

nodemon installation
  nodemon is a tool that helps develop Node.js 
  based applications by automatically restarting 
  the node application when file changes
  in the directory are detected.

  nodemon does not require any additional changes to your code or 
  method of development. nodemon is a replacement wrapper for node. 
  To use nodemon, replace the word node on the command line when executing your script.

>> npm install --save-dev nodemon

Mise En Place de quelques EndPoints 

>> Stockage des donnes static

Mise En Place des helpers, Gestion
des reponses sous format JSON 

qu'est -ce que le type Mime ??

Les "types MIME" (Multipurpose Internet Mail Extensions) 
sont utilisés pour classer différents types de fichiers 
de données sur Internet. En programmation, 
les types MIME sont couramment utilisés pour 
déterminer comment traiter les données entrantes, en particulier 
dans le contexte des applications web et des serveurs web.

Morgan MiddleWare Installation 

HTTP request logger middleware for node.js


STOP 2h10

Decouverte et Installation de L'ORM sequelize et du driver postgres sql 
Mise En place de la Connextion a la base de donnee 

NB: Vous devez cree la base de donnes pokedex

Mise en Place de la connexion a la db postgres 

Reprise des actions CRUD avec une base de donnes dynamique


Sequelize Getter and Setters

Getters
Getters will be called automatically when the attribute is read, be it through model.get('attribute'), or model.attribute.
The only exception is model.getDataValue('attribute'), which will return the raw value of the attribute, without calling the getter.

class User extends Model {
  @Attribute(DataTypes.STRING)
  @NotNull
  get username(): string {
    return this.getDataValue('username').toUpperCase();
  }
}

const user = User.build({ username: 'SuperUser123' });

// This will call the getter
console.log(user.username); // 'SUPERUSER123'

// This will not call the getter
console.log(user.getDataValue('username')); // 'SuperUser123'

Setters
Setters will be called automatically when the attribute is set, be it through model.set('attribute', value), or model.attribute = value.
The only exception is model.setDataValue('attribute', value), which will set the raw value of the attribute, without calling the setter.

class User extends Model {
  @Attribute(DataTypes.STRING)
  @NotNull
  set username(value: string) {
    this.setDataValue('username', value.toUpperCase());
  }
}

Sequelize Validations
Sequelize is an Object-Relational Mapping (ORM) library for Node.js that
 provides various features for working with relational databases. 
Sequelize includes a powerful validation system that allows you to define and enforce 
constraints on the data you store in your database. These validations help ensure data 
integrity and consistency. Here are some common Sequelize validations you can use:

5h39:40