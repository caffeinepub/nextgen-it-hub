module {
  public type UserStatus = { #pending; #verified };

  public type UserRegistrationRequest = {
    name : Text;
    email : Text;
    phone : Text;
    whatsapp : Text;
    careOf : Text;
    address : Text;
    district : Text;
    state : Text;
    pincode : Text;
    country : Text;
  };

  public type UserRegistrationData = {
    userId : Text;
    name : Text;
    email : Text;
    phone : Text;
    whatsapp : Text;
    careOf : Text;
    address : Text;
    district : Text;
    state : Text;
    pincode : Text;
    country : Text;
    status : UserStatus;
    adminUserId : Text;
    adminPassword : Text;
    createdAt : Int;
  };

  public type UserLoginProfile = {
    userId : Text;
    name : Text;
    email : Text;
    phone : Text;
    status : UserStatus;
  };
};
