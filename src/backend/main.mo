import List "mo:core/List";
import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Ord "mo:core/Order";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Time "mo:core/Time";
import AccessControl "lib/access-control";
import Principal "mo:core/Principal";
import MixinAuthorization "mixins/authorization-api";
import Storage "lib/storage";
import MixinStorage "mixins/storage-api";
import MixinUserRegistration "mixins/user-registration-api";
import UserRegTypes "types/userRegistration";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // ── User Registration State ───────────────────────────────────────────────
  let userRegistrations = List.empty<UserRegTypes.UserRegistrationData>();
  let userRegCounter = { var value : Nat = 1 };
  include MixinUserRegistration(accessControlState, userRegistrations, userRegCounter);

  // ── User Profile ──────────────────────────────────────────────────────────────────────
  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };
  let userProfiles = Map.empty<Principal, UserProfile>();

  // ── Products ────────────────────────────────────────────────────────────────────────────
  public type ProductCategory = { #laptops; #desktops; #accessories; #networking };

  public type Product = {
    id : Nat;
    title : Text;
    description : Text;
    price : Nat;
    category : ProductCategory;
    imageBlob : ?Storage.ExternalBlob;
    specs : [Text];
    inStock : Bool;
  };

  module Product {
    public func compare(a : Product, b : Product) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let products = Map.empty<Nat, Product>();
  var nextProductId = 1;

  // ── Jobs ──────────────────────────────────────────────────────────────────────────────
  public type JobSector = { #government; #privateSector };

  public type Job = {
    id : Nat;
    title : Text;
    organization : Text;
    location : Text;
    sector : JobSector;
    salary : Nat;
    eligibility : Text;
    applyLink : Text;
    postedDate : Time.Time;
    applicationDeadline : Time.Time;
    description : Text;
  };

  module Job {
    public func compare(a : Job, b : Job) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let jobs = Map.empty<Nat, Job>();
  var nextJobId = 1;

  // ── Document Cards ─────────────────────────────────────────────────────────────────
  public type DocumentCategory = { #aadhaar; #pan; #passport; #voter; #driving; #other };

  public type DocumentCard = {
    id : Nat;
    title : Text;
    category : DocumentCategory;
    description : Text;
    requirements : [Text];
    steps : [Text];
    officialLink : Text;
    processingTime : Nat;
  };

  module DocumentCard {
    public func compare(a : DocumentCard, b : DocumentCard) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let documentCards = Map.empty<Nat, DocumentCard>();
  var nextDocCardId = 1;

  // ── Cart ────────────────────────────────────────────────────────────────────────────
  public type CartItem = { productId : Nat; quantity : Nat };
  let carts = Map.empty<Principal, List.List<CartItem>>();

  // ── Songs ─────────────────────────────────────────────────────────────────────────
  public type SongStyle = {
    #bihu; #romantic; #modern; #folk; #devotional;
    #patriotic; #sad; #dance; #classical; #children;
  };

  public type SongLanguage = { #assamese; #hindi; #bengali; #bodo; #nepali; #mixed };

  public type Song = {
    id : Nat;
    title : Text;
    album : Text;
    movie : Text;
    year : Nat;
    style : SongStyle;
    language : SongLanguage;
    youtubeId : Text;
    duration : Text;
    lyrics : ?Text;
  };

  module Song {
    public func compare(a : Song, b : Song) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let songs = Map.empty<Nat, Song>();
  var nextSongId = 1;

  // ── Site Settings ─────────────────────────────────────────────────────────────────
  // v1 shape — the OLD stable variable `siteSettings` had this shape; renamed to
  // `siteSettingsV1` so the upgrade checker accepts the migration.
  type SiteSettingsV1 = {
    siteName : Text;
    tagline : Text;
    heroTitle : Text;
    heroSubtitle : Text;
    contactPhone : Text;
    contactEmail : Text;
    contactAddress : Text;
    announcementBanner : Text;
  };

  public type SiteSettings = {
    siteName : Text;
    tagline : Text;
    heroTitle : Text;
    heroSubtitle : Text;
    contactPhone : Text;
    contactEmail : Text;
    contactAddress : Text;
    announcementBanner : Text;
    // v2 fields — default "" when migrating from v1
    adminPhotoUrl : Text;
    adminParagraph : Text;
    adminAchievements : Text;
    socialWhatsApp : Text;
    socialYouTube : Text;
    socialInstagram : Text;
    socialFacebook : Text;
    googleMapsEmbed : Text;
    certificateUrls : Text;
  };

  // `siteSettings` is the OLD stable var name — kept as SiteSettingsV1 for upgrade compat.
  // After migration, we clear it. New data lives in `siteSettingsV2`.
  var siteSettings : ?SiteSettingsV1 = null;
  var siteSettingsV2 : ?SiteSettings = null;

  system func postupgrade() {
    // Migrate v1 → v2 on first upgrade
    switch (siteSettings) {
      case (?v1) {
        if (siteSettingsV2 == null) {
          siteSettingsV2 := ?{
            siteName = v1.siteName;
            tagline = v1.tagline;
            heroTitle = v1.heroTitle;
            heroSubtitle = v1.heroSubtitle;
            contactPhone = v1.contactPhone;
            contactEmail = v1.contactEmail;
            contactAddress = v1.contactAddress;
            announcementBanner = v1.announcementBanner;
            adminPhotoUrl = "";
            adminParagraph = "";
            adminAchievements = "";
            socialWhatsApp = "";
            socialYouTube = "";
            socialInstagram = "";
            socialFacebook = "";
            googleMapsEmbed = "";
            certificateUrls = "";
          };
        };
        siteSettings := null; // clear old v1 after migration
      };
      case (null) {};
    };
  };

  // ── Contact Submissions ────────────────────────────────────────────────────────
  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    phone : Text;
    timestamp : Int;
    isRead : Bool;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let contactSubmissions = List.empty<ContactSubmission>();
  var nextContactSubmissionId = 1;

  // ── Orders ─────────────────────────────────────────────────────────────────────────
  public type OrderStatus = { #pending; #confirmed; #shipped; #delivered; #cancelled };

  public type OrderItem = {
    productId : Nat;
    productTitle : Text;
    quantity : Nat;
    price : Nat;
  };

  public type Order = {
    id : Nat;
    customerName : Text;
    customerPhone : Text;
    customerEmail : Text;
    addressStreet : Text;
    addressCity : Text;
    addressState : Text;
    addressPincode : Text;
    items : [OrderItem];
    totalAmount : Nat;
    status : OrderStatus;
    paymentMethod : Text;
    paymentStatus : Text;
    orderDate : Time.Time;
    trackingId : Text;
    notes : Text;
  };

  module OrderModule {
    public func compare(a : Order, b : Order) : Ord.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let orders = Map.empty<Nat, Order>();
  var nextOrderId = 1;

  // ── App Settings ─────────────────────────────────────────────────────────────────
  public type AppSettings = {
    razorpayKeyId : Text;
    razorpayKeySecret : Text;
    adsensePublisherId : Text;
    adsenseCode : Text;
    shipmentApiKey : Text;
    shipmentProvider : Text;
    shipmentApiUrl : Text;
  };
  var appSettings : ?AppSettings = null;

  // ── Song Engagement (Likes & Comments) ───────────────────────────────────────────
  // songId (Text) → Set of userId strings (Text) who liked this song
  let songLikes = Map.empty<Text, Set.Set<Text>>();

  public type SongComment = {
    id : Text;
    songId : Text;
    userId : Text;
    userName : Text;
    text : Text;
    createdAt : Int;
    parentCommentId : ?Text;
    likeCount : Nat;
  };

  module SongComment {
    public func compare(a : SongComment, b : SongComment) : Ord.Order {
      // Text compare for IDs; sort ascending by creation time
      if (a.createdAt < b.createdAt) { #less }
      else if (a.createdAt > b.createdAt) { #greater }
      else { #equal };
    };
  };

  // commentId (Text) → SongComment
  let songComments = Map.empty<Text, SongComment>();
  var nextCommentId : Nat = 1;

  // ════════════════════════════════════════════════════════════════════════════════
  // User Profile
  // ════════════════════════════════════════════════════════════════════════════════

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.add(caller, profile);
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Products
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func addProduct(product : Product) : async Nat {
    let id = nextProductId;
    nextProductId += 1;
    products.add(id, { product with id });
    id;
  };

  public shared func updateProduct(product : Product) : async () {
    if (products.containsKey(product.id)) {
      products.add(product.id, product);
    } else {
      let newId = nextProductId;
      nextProductId += 1;
      products.add(newId, { product with id = newId });
    };
  };

  public shared func deleteProduct(productId : Nat) : async () {
    if (products.containsKey(productId)) {
      products.remove(productId);
    };
  };

  public query func getProduct(productId : Nat) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?p) { p };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query func getProductsByCategory(category : ProductCategory) : async [Product] {
    products.values().toArray().filter(func(p) { p.category == category }).sort();
  };

  public query func getProductByTextId(id : Text) : async Product {
    switch (Nat.fromText(id)) {
      case (null) { Runtime.trap("Invalid product id") };
      case (?natId) {
        switch (products.get(natId)) {
          case (null) { Runtime.trap("Product does not exist") };
          case (?p) { p };
        };
      };
    };
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Jobs
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func addJob(job : Job) : async Nat {
    let id = nextJobId;
    nextJobId += 1;
    jobs.add(id, { job with id });
    id;
  };

  public shared func updateJob(job : Job) : async () {
    if (jobs.containsKey(job.id)) {
      jobs.add(job.id, job);
    } else {
      let newId = nextJobId;
      nextJobId += 1;
      jobs.add(newId, { job with id = newId });
    };
  };

  public shared func deleteJob(jobId : Nat) : async () {
    if (jobs.containsKey(jobId)) {
      jobs.remove(jobId);
    };
  };

  public query func getJob(jobId : Nat) : async Job {
    switch (jobs.get(jobId)) {
      case (null) { Runtime.trap("Job does not exist") };
      case (?j) { j };
    };
  };

  public query func getAllJobs() : async [Job] {
    jobs.values().toArray().sort();
  };

  public query func getJobsBySector(sector : JobSector) : async [Job] {
    jobs.values().toArray().filter(func(j) { j.sector == sector }).sort();
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Document Cards
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func addDocumentCard(docCard : DocumentCard) : async Nat {
    let id = nextDocCardId;
    nextDocCardId += 1;
    documentCards.add(id, { docCard with id });
    id;
  };

  public shared func updateDocumentCard(docCard : DocumentCard) : async () {
    if (documentCards.containsKey(docCard.id)) {
      documentCards.add(docCard.id, docCard);
    } else {
      let newId = nextDocCardId;
      nextDocCardId += 1;
      documentCards.add(newId, { docCard with id = newId });
    };
  };

  public shared func deleteDocumentCard(docCardId : Nat) : async () {
    if (documentCards.containsKey(docCardId)) {
      documentCards.remove(docCardId);
    };
  };

  public query func getDocumentCard(docCardId : Nat) : async DocumentCard {
    switch (documentCards.get(docCardId)) {
      case (null) { Runtime.trap("Document card does not exist") };
      case (?d) { d };
    };
  };

  public query func getAllDocumentCards() : async [DocumentCard] {
    documentCards.values().toArray().sort();
  };

  public query func getDocumentCardsByCategory(category : DocumentCategory) : async [DocumentCard] {
    documentCards.values().toArray().filter(func(dc) { dc.category == category }).sort();
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Cart
  // ════════════════════════════════════════════════════════════════════════════════

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    let existingCart = switch (carts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?cart) { cart };
    };
    let cartArray = existingCart.toArray();
    var found = false;
    let updatedCart = cartArray.map(func(item) {
      if (item.productId == productId) {
        found := true;
        { productId = item.productId; quantity = item.quantity + quantity };
      } else { item };
    });
    if (not found) {
      let newCart = List.fromArray<CartItem>(updatedCart);
      newCart.add({ productId; quantity });
      carts.add(caller, newCart);
    } else {
      carts.add(caller, List.fromArray<CartItem>(updatedCart));
    };
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart does not exist") };
      case (?cart) {
        let filteredCart = cart.toArray().filter(func(item) { item.productId != productId });
        carts.add(caller, List.fromArray<CartItem>(filteredCart));
      };
    };
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    if (not carts.containsKey(caller)) {
      Runtime.trap("Cart does not exist");
    };
    carts.remove(caller);
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Songs
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func addSong(song : Song) : async Nat {
    let id = nextSongId;
    nextSongId += 1;
    songs.add(id, { song with id });
    id;
  };

  public shared func updateSong(song : Song) : async () {
    if (songs.containsKey(song.id)) {
      songs.add(song.id, song);
    } else {
      let newId = nextSongId;
      nextSongId += 1;
      songs.add(newId, { song with id = newId });
    };
  };

  public shared func deleteSong(songId : Nat) : async () {
    if (songs.containsKey(songId)) {
      songs.remove(songId);
    };
  };

  public query func getSong(songId : Nat) : async Song {
    switch (songs.get(songId)) {
      case (null) { Runtime.trap("Song does not exist") };
      case (?s) { s };
    };
  };

  public query func getAllSongs() : async [Song] {
    songs.values().toArray().sort();
  };

  public query func getSongsByStyle(style : SongStyle) : async [Song] {
    songs.values().toArray().filter(func(s) { s.style == style }).sort();
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Site Settings
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func saveSiteSettings(settings : SiteSettings) : async () {
    siteSettingsV2 := ?settings;
  };

  public query func getSiteSettings() : async ?SiteSettings {
    siteSettingsV2;
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Contact Submissions
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func saveContactSubmission(sub : ContactSubmission) : async Nat {
    let id = nextContactSubmissionId;
    nextContactSubmissionId += 1;
    contactSubmissions.add({ sub with id; timestamp = Time.now() });
    id;
  };

  public query func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray().sort();
  };

  public shared func deleteContactSubmission(id : Nat) : async () {
    let arr = contactSubmissions.toArray().filter(func(s) { s.id != id });
    contactSubmissions.clear();
    contactSubmissions.addAll(arr.values());
  };

  public shared func markContactSubmissionRead(id : Nat) : async () {
    contactSubmissions.mapInPlace(
      func(s) {
        if (s.id == id) { { s with isRead = true } } else { s };
      }
    );
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Orders
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func placeOrder(order : Order) : async Nat {
    let id = nextOrderId;
    nextOrderId += 1;
    orders.add(id, { order with id; orderDate = Time.now() });
    id;
  };

  public query func getAllOrders() : async [Order] {
    orders.values().toArray().sort();
  };

  public query func getOrder(orderId : Nat) : async Order {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order does not exist") };
      case (?o) { o };
    };
  };

  public shared func updateOrderStatus(orderId : Nat, status : OrderStatus, trackingId : Text) : async () {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order does not exist") };
      case (?o) {
        orders.add(orderId, { o with status; trackingId });
      };
    };
  };

  public shared func deleteOrder(orderId : Nat) : async () {
    if (orders.containsKey(orderId)) {
      orders.remove(orderId);
    };
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // App Settings
  // ════════════════════════════════════════════════════════════════════════════════

  public shared func saveAppSettings(settings : AppSettings) : async () {
    appSettings := ?settings;
  };

  public query func getAppSettings() : async ?AppSettings {
    appSettings;
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Song Likes
  // ════════════════════════════════════════════════════════════════════════════════

  public shared ({ caller }) func toggleSongLike(songId : Text) : async { liked : Bool; count : Nat } {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: must be logged in to like songs");
    };
    let userId = caller.toText();
    let likersSet = switch (songLikes.get(songId)) {
      case (null) { Set.empty<Text>() };
      case (?s) { s };
    };
    let alreadyLiked = likersSet.contains(userId);
    if (alreadyLiked) {
      likersSet.remove(userId);
    } else {
      likersSet.add(userId);
    };
    songLikes.add(songId, likersSet);
    { liked = not alreadyLiked; count = likersSet.size() };
  };

  public query ({ caller }) func getSongLikes(songId : Text) : async { count : Nat; likedByUser : Bool } {
    let likersSet = switch (songLikes.get(songId)) {
      case (null) { return { count = 0; likedByUser = false } };
      case (?s) { s };
    };
    let likedByUser = if (caller.isAnonymous()) {
      false;
    } else {
      likersSet.contains(caller.toText());
    };
    { count = likersSet.size(); likedByUser };
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // Song Comments
  // ════════════════════════════════════════════════════════════════════════════════

  public shared ({ caller }) func addSongComment(
    songId : Text,
    userName : Text,
    text : Text,
    parentCommentId : ?Text,
  ) : async { #ok : SongComment; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Unauthorized: must be logged in to comment");
    };
    if (text.size() == 0) {
      return #err("Comment text cannot be empty");
    };
    // Validate parent exists if provided
    switch (parentCommentId) {
      case (?pid) {
        switch (songComments.get(pid)) {
          case (null) { return #err("Parent comment not found") };
          case (?_) {};
        };
      };
      case (null) {};
    };
    let commentId = nextCommentId.toText() # "-" # songId;
    nextCommentId += 1;
    let comment : SongComment = {
      id = commentId;
      songId;
      userId = caller.toText();
      userName;
      text;
      createdAt = Time.now();
      parentCommentId;
      likeCount = 0;
    };
    songComments.add(commentId, comment);
    #ok(comment);
  };

  public query func getSongComments(songId : Text) : async [SongComment] {
    songComments.values()
      .filter(func(c) { c.songId == songId })
      .toArray()
      .sort();
  };

  public shared ({ caller }) func deleteSongComment(commentId : Text) : async { #ok : (); #err : Text } {
    switch (songComments.get(commentId)) {
      case (null) { #err("Comment not found") };
      case (?comment) {
        let isOwner = (not caller.isAnonymous()) and (comment.userId == caller.toText());
        let isAdmin = AccessControl.isAdmin(accessControlState, caller);
        if (not isOwner and not isAdmin) {
          return #err("Unauthorized: only comment owner or admin can delete");
        };
        songComments.remove(commentId);
        #ok(());
      };
    };
  };

  public shared ({ caller }) func likeSongComment(commentId : Text) : async { #ok : Nat; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Unauthorized: must be logged in to like comments");
    };
    switch (songComments.get(commentId)) {
      case (null) { #err("Comment not found") };
      case (?comment) {
        let updated = { comment with likeCount = comment.likeCount + 1 };
        songComments.add(commentId, updated);
        #ok(updated.likeCount);
      };
    };
  };
};
