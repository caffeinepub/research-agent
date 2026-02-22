import Time "mo:core/Time";
import Text "mo:core/Text";

actor {
  type Source = {
    title : Text;
    url : Text;
    snippet : Text;
  };

  type ResearchQueryResponse = {
    queryText : Text;
    summary : Text;
    sources : [Source];
    timestamp : Text;
  };

  public shared func researchQuery(queryText : Text, summary : Text, sources : [Source]) : async ResearchQueryResponse {
    let timestamp = Time.now().toText();
    {
      queryText;
      summary;
      sources;
      timestamp;
    };
  };
};
