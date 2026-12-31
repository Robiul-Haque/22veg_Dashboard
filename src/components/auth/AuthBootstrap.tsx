import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { setCredentials, logOut, setInitialized } from '../../redux/features/auth/authSlice';
import { authApi } from '../../redux/features/auth/authApi';

let hasBootstrapped = false;

export const AuthBootstrap: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  useEffect(() => {
    // Run the session restore only once per page load. It must not run again
    // after logout, otherwise a still-valid refresh cookie could sign the user
    // back in immediately.
    if (hasBootstrapped) return;
    hasBootstrapped = true;

    if (accessToken) {
      dispatch(setInitialized());
      return;
    }

    void (async () => {
      try {
        const result = await dispatch(authApi.endpoints.refreshToken.initiate()).unwrap();
        const data = (result as any)?.data;
        if (data?.accessToken) {
          dispatch(
            setCredentials({
              user: data.user,
              accessToken: data.accessToken,
            })
          );
        } else {
          dispatch(logOut());
        }
      } catch {
        dispatch(logOut());
      } finally {
        dispatch(setInitialized());
      }
    })();
  }, [dispatch, accessToken]);

  return <>{children}</>;
};

export default AuthBootstrap;