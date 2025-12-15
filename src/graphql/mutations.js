import { gql } from '@apollo/client';

// Mutation pour créer/sauvegarder un compte
export const SAVE_COMPTE = gql`
  mutation SaveCompte($compte: CompteRequest!) {
    saveCompte(compte: $compte) {
      id
      solde
      dateCreation
      type
    }
  }
`;

// Mutation pour ajouter une transaction
export const ADD_TRANSACTION = gql`
  mutation AddTransaction($transactionRequest: TransactionRequestInput!) {
    addTransaction(transactionRequest: $transactionRequest) {
      id
      montant
      date
      type
      compte {
        id
        solde
        dateCreation
        type
      }
    }
  }
`;