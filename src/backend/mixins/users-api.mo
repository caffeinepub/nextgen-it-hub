import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import UserLib "../lib/users";
import Types "../types/users";

mixin (usersState : UserLib.State) {
  /// Submit a new user registration (open to anyone)
  public shared func registerUser(
    request : Types.UserRegistrationRequest
  ) : async { #ok : Text; #err : Text } {
    Runtime.trap("not implemented");
  };

  /// Admin: list all pending and verified registrations
  public shared func getAllUserRegistrations() : async [Types.UserRegistrationData] {
    Runtime.trap("not implemented");
  };

  /// Admin: verify a registration and assign login credentials
  public shared func verifyUserRegistration(
    userId : Text,
    adminId : Text,
    adminPassword : Text,
  ) : async { #ok : Text; #err : Text } {
    Runtime.trap("not implemented");
  };

  /// User: log in using admin-issued credentials
  public shared func loginUser(
    adminId : Text,
    password : Text,
  ) : async { #ok : Types.UserProfile; #err : Text } {
    Runtime.trap("not implemented");
  };
};
