import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/users";

module {
  public type State = {
    registrations : Map.Map<Text, Types.UserRegistrationData>;
    registrationCounter : List.List<Nat>;
  };

  public func initState() : State {
    {
      registrations = Map.empty<Text, Types.UserRegistrationData>();
      registrationCounter = List.singleton<Nat>(0);
    };
  };

  /// Generate a sequential user ID
  public func nextUserId(state : State) : Text {
    Runtime.trap("not implemented");
  };

  /// Store a new registration request, returning the generated userId
  public func registerUser(
    state : State,
    request : Types.UserRegistrationRequest,
  ) : { #ok : Text; #err : Text } {
    Runtime.trap("not implemented");
  };

  /// Return all registrations (admin only)
  public func getAllRegistrations(state : State) : [Types.UserRegistrationData] {
    Runtime.trap("not implemented");
  };

  /// Mark a registration as verified and assign admin credentials
  public func verifyRegistration(
    state : State,
    userId : Text,
    adminId : Text,
    adminPassword : Text,
  ) : { #ok : Text; #err : Text } {
    Runtime.trap("not implemented");
  };

  /// Validate admin-issued credentials and return the user profile on success
  public func loginUser(
    state : State,
    adminId : Text,
    password : Text,
  ) : { #ok : Types.UserProfile; #err : Text } {
    Runtime.trap("not implemented");
  };
};
