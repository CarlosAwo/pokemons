const VALID_POKEMON_TYPES = ['Plante', 'Fée', 'Poison', 'Feu', 'Eau', 'Insecte', 'Vol', 'Normal', 'Electrik']
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Pokemon', {
  // Model attributes are defined here
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { len: [1, 23], notNull: true, notEmpty: true }
  },

  hp: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate:{ min: 0, max: 999, isInt: true, notNull: true }
  },

  cp: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate:{ min:0, max: 99, isInt: true, notNull: true }
  },

  picture: {
    type: DataTypes.STRING,
    allowNull: false,
    validate:{ isUrl: true, notNull: true }
  },

  types: {
    type: DataTypes.STRING,
    allowNull: false,
    validate:{
      isTypesValid(value){
        if((!value)){
          throw new Error("Les types d'un pokemon doivent etres renseigne dans un tableau")
        }
        if((value.split(',').length > 3)){
          throw new Error("Un Pokemon ne peut avoir que tout au plus 3 types")
        }
        value.split(',').forEach(element => {
          if(!VALID_POKEMON_TYPES.includes(element)){
            throw new Error(`Les types valides pour un Pokemon sont: ${VALID_POKEMON_TYPES.join()}`)
          }     
        });
      }
    },
    get() { return this.getDataValue('types').split(',')  },
    set(types) { this.setDataValue('types', types.join()) }
  }

}, {
  timestamps: true
});

}