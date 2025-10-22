import { User } from '../types';

declare global {
  // Fix: Replaced the conflicting 'window.aistudio' declaration with an augmentation
  // of the 'AIStudio' interface. The error messages indicated a global 'AIStudio' 
  // type was already defined. Augmenting it directly adds the 'auth' property to 
  // the existing type, resolving all related TypeScript errors.
  interface AIStudio {
    auth: {
      signIn: () => Promise<any>;
      signOut: () => Promise<void>;
      getIdentity: () => Promise<{
        profile: {
          name: string;
          email: string;
        };
        id_token: {
          payload: {
            sub: string;
          }
        }
      } | null>;
    };
  }
}

const transformIdentityToUser = (identity: any): User | null => {
  if (!identity || !identity.profile) return null;
  return {
    id: identity.id_token.payload.sub,
    name: identity.profile.name,
    email: identity.profile.email,
  };
};

export const signIn = async (): Promise<User | null> => {
  try {
    if (window.aistudio?.auth) {
      const identity = await window.aistudio.auth.signIn();
      return transformIdentityToUser(identity);
    }
    return null;
  } catch (error) {
    console.error("Google Sign-In failed:", error);
    return null;
  }
};

export const signOut = async (): Promise<void> => {
  try {
    if (window.aistudio?.auth) {
      await window.aistudio.auth.signOut();
    }
  } catch (error) {
    console.error("Google Sign-Out failed:", error);
  }
};

export const getIdentity = async (): Promise<User | null> => {
  try {
    if (window.aistudio?.auth) {
      const identity = await window.aistudio.auth.getIdentity();
      return transformIdentityToUser(identity);
    }
    return null;
  } catch (error) {
    console.error("Failed to get identity:", error);
    return null;
  }
};
