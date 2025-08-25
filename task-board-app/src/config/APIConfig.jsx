import { currentAuthenticationToken } from '../utils/APITokenUtils';







/* eslint-disable array-callback-return */
import axios from 'axios';

/**
 * @typedef {Object} APIOptions
 * @property {Object} queryParams
 * @property {Object} pathParams
 * @property {Object} body
 * @property {Object} headers
 * @property {string} accessTokenPreferenceKey
 */

axios.interceptors.response.use(
  response => response,
  error => {
    return Promise.reject(error);
  }
);

const DEFAULT_OPTIONS = {
  queryParams: {},
  pathParams: {},
  body: {},
  headers: {}
};

class APIError extends Error {
  constructor(message, cause, status) {
    super(message, { cause });
    this.name = "API_ERROR";
    this.status = status;
  }
}

const SOMETHING_WENT_WRONG = 'Something went wrong. Please try again later';

const _formattedErrorMessage = serverError => {
  if (typeof serverError === 'string') return serverError;

  if (typeof serverError === 'object') {
    if (Object.keys(serverError).length === 0) return;

    const error = serverError?.detail || serverError?.message || {};

    if (Array.isArray(error.message)) {
      return error.message[0].message;
    } else {
      return _formattedErrorMessage(error);
    }
  }
};

const _getErrorMessage = axiosError => {
  const response = axiosError.response;

  const errorMessage = axiosError?.message ?? SOMETHING_WENT_WRONG;
  let serverError = {};

  if (!response) return { errorMessage, serverError };

  serverError = response.data;
  const status = response.status;
  const serverErrorMessage = _formattedErrorMessage(serverError);

  if (!serverErrorMessage) return { errorMessage, serverError, status };
  if (typeof serverErrorMessage === 'object') {
    return { errorMessage, serverError, status };
  }

  return { errorMessage: serverErrorMessage, serverError, status};
};

class APIService {
  constructor({ accessTokenPreferenceKey }) {
    this.accessTokenPreferenceKey = accessTokenPreferenceKey;
  }

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   * @returns
   */
  get = async (url, options = DEFAULT_OPTIONS, withCredentials = false) => {
    url = this._prepareURL(url, options);
    const _headers = this._prepareHeaders(options);

    try {
      const response = await axios.get(url, { 
        headers: _headers,
        withCredentials: withCredentials
      });
      const data = await _formattedResponse(response);

      return data;
    } catch (e) {
      const { errorMessage, serverError, status } = _getErrorMessage(e);
      throw new APIError(errorMessage, serverError, status);
    }
  };

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   * @returns
   */
  post = async (url, options = DEFAULT_OPTIONS, withCredentials = false) => {
    url = this._prepareURL(url, options);
    const _headers = this._prepareHeaders(options);
    if (options.formData && Object.keys(options.formData).length) {
      const data = new FormData();
      Object.keys(options.formData).forEach(item => {
        data.append(item, options.formData[item]);
      });
      options.body = data;
    }
    try {
      const response = await axios.post(url, options.body, {
        headers: _headers,
        withCredentials: withCredentials
      });
      const data = await _formattedResponse(response);

      return data;
    } catch (e) {
      const { errorMessage, serverError, status } = _getErrorMessage(e);
      throw new APIError(errorMessage, serverError, status);    }
  };

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   * @returns
   */
  put = async (url, options = DEFAULT_OPTIONS, withCredentials = false) => {
    url = this._prepareURL(url, options);
    const _headers = this._prepareHeaders(options);

    try {
      if (options.formData && Object.keys(options.formData).length) {
        const data = new FormData();
        Object.keys(options.formData).forEach(item => {
          data.append(item, options.formData[item]);
        });
        options.body = data;
      }
      const response = await axios.put(url, options.body, {
        headers: _headers,
        withCredentials: withCredentials
      });
      const data = await _formattedResponse(response);

      return data;
    } catch (e) {
      const { errorMessage, serverError, status } = _getErrorMessage(e);
      throw new APIError(errorMessage, serverError, status);
    }
  };

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   * @returns
   */
  patch = async (url, options = DEFAULT_OPTIONS, withCredentials = false) => {
    url = this._prepareURL(url, options);
    const _headers = this._prepareHeaders(options);

    try {
      if (options.formData && Object.keys(options.formData).length) {
        const data = new FormData();
        Object.keys(options.formData).forEach(item => {
          data.append(item, options.formData[item]);
        });
        options.body = data;
      }
      const response = await axios.patch(url, options.body, {
        headers: _headers,
        withCredentials: withCredentials
      });
      const data = await _formattedResponse(response);

      return data;
    } catch (e) {
      const { errorMessage, serverError, status } = _getErrorMessage(e);
      throw new APIError(errorMessage, serverError, status);
    }
  };

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   * @returns
   */
  delete = async (url, options = DEFAULT_OPTIONS, withCredentials = false) => {
    url = this._prepareURL(url, options);
    const _headers = this._prepareHeaders(options);

    try {
      const response = await axios.delete(url, { 
        headers: _headers,
        withCredentials: withCredentials });
      const data = await _formattedResponse(response);

      return data;
    } catch (e) {
      const { errorMessage, serverError, status } = _getErrorMessage(e);
      throw new APIError(errorMessage, serverError, status);
    }
  };

  /**
   *
   * @param {string} url
   * @param {APIOptions} options
   */
  _prepareURL = (url, options = DEFAULT_OPTIONS) => {
    const { queryParams = {}, pathParams = {} } = options;

    Object.entries(pathParams).forEach(([k, v]) => {
      url = url.replaceAll(`:${k}`, v);
    });

    const params = new URLSearchParams(queryParams);
    const qp = params.toString();

    url = url + `?${qp}`;
    return url;
  };

  _prepareHeaders = (options = DEFAULT_OPTIONS) => {
    return {
      Authorization: `${localStorage.getItem(this.accessTokenPreferenceKey)}`,
      ...(options?.headers || {})
    };
  };
}

/**
 *
 * @param {AxiosResponse} response
 */
const _formattedResponse = async response => {
  // if (response.data.data) {
  //   return response.data.data
  // }

  return response.data;
};

export { APIService };


export const API = new APIService({ accessTokenPreferenceKey: currentAuthenticationToken() })
