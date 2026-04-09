import Time "mo:core/Time";

module {
  /// Registration request submitted by an unauthenticated user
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

  /// Full user record stored in the canister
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
    /// #pending | #verified
    status : UserStatus;
    /// Admin-assigned login ID (set on verification)
    adminUserId : Text;
    /// Admin-assigned password hash (set on verification)
    adminPassword : Text;
    createdAt : Time.Time;
  };

  public type UserStatus = { #pending; #verified };

  /// Public profile returned to a logged-in user
  public type UserProfile = {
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
  };
};
