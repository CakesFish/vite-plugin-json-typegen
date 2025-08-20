// Auto-generated type definitions
// Generated at: 2025-08-20T02:22:41.981Z

export interface RemoteUserAddressGeo {
  lat: string;
  lng: string;
}

export interface RemoteUserAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: RemoteUserAddressGeo;
}

export interface RemoteUserCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface RemoteUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: RemoteUserAddress;
  phone: string;
  website: string;
  company: RemoteUserCompany;
}

export default RemoteUser;
