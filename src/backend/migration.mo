import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  // ── Old types (copied from previous version) ────────────────────────────────
  type OldSongStyle = {
    #bihu; #romantic; #modern; #folk; #devotional;
    #patriotic; #sad; #dance; #classical; #children;
  };
  type OldSongLanguage = { #assamese; #hindi; #bengali; #bodo; #nepali; #mixed };

  type OldSong = {
    id : Nat;
    title : Text;
    album : Text;
    movie : Text;
    year : Nat;
    style : OldSongStyle;
    language : OldSongLanguage;
    youtubeId : Text;
    duration : Text;
  };

  // ── New types ────────────────────────────────────────────────────────────────
  type NewSong = {
    id : Nat;
    title : Text;
    album : Text;
    movie : Text;
    year : Nat;
    style : OldSongStyle;
    language : OldSongLanguage;
    youtubeId : Text;
    duration : Text;
    lyrics : ?Text;
  };

  // ── Migration record types ───────────────────────────────────────────────────
  type OldActor = {
    songs : Map.Map<Nat, OldSong>;
  };

  type NewActor = {
    songs : Map.Map<Nat, NewSong>;
  };

  // ── Migration function ───────────────────────────────────────────────────────
  public func run(old : OldActor) : NewActor {
    let songs = old.songs.map<Nat, OldSong, NewSong>(
      func(_id, oldSong) {
        { oldSong with lyrics = null };
      }
    );
    { songs };
  };
};
