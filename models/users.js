const mongoose = require('mongoose');
const Schema   = mongoose.Schema;
const bcrypt   = require('bcrypt');

// 사용자 스키마
const Users = new Schema({
    username : String,
    password : String,
    admin    : {
        type    : Boolean,
        default : false
    }
});


// statics 은 스키마를 확장한다.
Users.statics.create = async function(username, password) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = new this({
        username,
        password: hashedPassword
    });

    return user.save(); // DB 저장
};

Users.statics.findOneByUsername = function(username) {
    return this.findOne({
        username
    }).exec();
};

Users.methods.verify = function(password) {
    return bcrypt.compare(password, this.password);
};

// Users 스키마의 admin 값을 true 로 
Users.methods.assignAdmin  = function() {
    this.admin = true;
    return this.save();
};

module.exports = mongoose.model('Users', Users);
