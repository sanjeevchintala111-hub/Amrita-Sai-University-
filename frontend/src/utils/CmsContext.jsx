import { createContext, useContext } from 'react';

export const CmsContext = createContext({
  cmsMode: 'user',
  isAdminEdit: false,
});

export function useCms() {
  return useContext(CmsContext);
}
