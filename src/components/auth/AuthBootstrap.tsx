import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { setCredentials, logOut, setInitialized } from '../../redux/features/auth/authSlice';
import { authApi } from '../../redux/features/auth/authApi';

let bootstrapPromise: Promise<void> | null = null;

export const AuthBootstrap: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  useEffect(() => {
    if (bootstrapPromise) return;
    if (accessToken) {
      dispatch(setInitialized());
      return;
    }

    bootstrapPromise = (async () => {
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
        bootstrapPromise = null;
      }
    })();
  }, [dispatch, accessToken]);

  return <>{children}</>;
};

export default AuthBootstrap;