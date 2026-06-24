module.exports = (sequelize, DataTypes) => {
    const Siswa = sequelize.define("Siswa", {
      id: {
        type: DataTypes.BIGINT(20),
        primaryKey: true,
        autoIncrement: true
      },
      nis: {
        type: DataTypes.STRING(20),
        allowNull: false
      },
      nama: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      jurusan: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      alamat: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      hp: {
        type: DataTypes.STRING(255),
        allowNull: false
      }
    });
    return Siswa;
  };
  