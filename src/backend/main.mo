import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Lead = {
    timestamp : Time.Time;
    name : Text;
    email : Text;
    message : Text;
  };

  module Lead {
    public func compare(lead1 : Lead, lead2 : Lead) : Order.Order {
      if (lead1.timestamp < lead2.timestamp) { #less } else if (lead1.timestamp > lead2.timestamp) {
        #greater;
      } else { #equal };
    };
  };

  var leadIdCounter = 0;
  let leads = Map.empty<Nat, Lead>();

  public shared ({ caller }) func submitLead(name : Text, email : Text, message : Text) : async () {
    if (name.size() == 0 or email.size() == 0) {
      Runtime.trap("Name and email cannot be empty");
    };

    let lead : Lead = {
      timestamp = Time.now();
      name;
      email;
      message;
    };

    leads.add(leadIdCounter, lead);
    leadIdCounter += 1;
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    leads.values().toArray().sort();
  };
};
