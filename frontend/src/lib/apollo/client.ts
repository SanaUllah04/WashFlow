import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export function createApolloClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "http://localhost:5000/graphql",
      // Keep requests server-side safe; browser requests use the public endpoint.
    }),
    cache: new InMemoryCache(),
  });
}
