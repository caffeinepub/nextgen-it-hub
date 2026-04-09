import AccessControl "../lib/access-control";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import UserRegTypes "../types/userRegistration";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userRegistrations : List.List<UserRegTypes.UserRegistrationData>,
  userRegCounter : { var value : Nat },
) {
  // ── User Registration ──────────────────────────────────────────────────────

  public shared func registerUserPublic(req : UserRegTypes.UserRegistrationRequest) : async { #ok : Text; #err : Text } {
    // Reject if email already registered
    let existing = userRegistrations.find(func(u) { u.email == req.email });
    switch (existing) {
      case (?_) { return #err("Email already registered. Please wait for admin verification.") };
      case (null) {};
    };

    let counter = userRegCounter.value;
    userRegCounter.value += 1;

    // Pad counter to 6 digits: NEXTGEN000001
    let padded = if (counter < 10) {
      "00000" # counter.toText()
    } else if (counter < 100) {
      "0000" # counter.toText()
    } else if (counter < 1000) {
      "000" # counter.toText()
    } else if (counter < 10000) {
      "00" # counter.toText()
    } else if (counter < 100000) {
      "0" # counter.toText()
    } else {
      counter.toText()
    };

    let userId = "NEXTGEN" # padded;

    let data : UserRegTypes.UserRegistrationData = {
      userId;
      name = req.name;
      email = req.email;
      phone = req.phone;
      whatsapp = req.whatsapp;
      careOf = req.careOf;
      address = req.address;
      district = req.district;
      state = req.state;
      pincode = req.pincode;
      country = req.country;
      status = #pending;
      adminUserId = "";
      adminPassword = "";
      createdAt = Time.now();
    };

    userRegistrations.add(data);
    #ok(userId)
  };

  public query ({ caller }) func getAllUserRegistrations() : async [UserRegTypes.UserRegistrationData] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    userRegistrations.toArray()
  };

  public shared ({ caller }) func verifyAndSetCredentials(userId : Text, newAdminUserId : Text, newAdminPassword : Text) : async { #ok : Text; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };

    var found = false;
    userRegistrations.mapInPlace(func(u) {
      if (u.userId == userId) {
        found := true;
        { u with status = #verified; adminUserId = newAdminUserId; adminPassword = newAdminPassword }
      } else { u }
    });

    if (found) {
      #ok("User " # userId # " verified successfully")
    } else {
      #err("User not found: " # userId)
    }
  };

  public query func loginWithCredentials(adminUserId : Text, adminPassword : Text) : async { #ok : UserRegTypes.UserLoginProfile; #err : Text } {
    let match = userRegistrations.find(func(u) {
      u.adminUserId == adminUserId and u.adminPassword == adminPassword and u.status == #verified
    });
    switch (match) {
      case (?u) {
        #ok({
          userId = u.userId;
          name = u.name;
          email = u.email;
          phone = u.phone;
          status = u.status;
        })
      };
      case (null) {
        #err("Invalid credentials or account not yet verified")
      };
    }
  };
};
