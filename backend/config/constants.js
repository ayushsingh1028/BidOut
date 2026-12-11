const UserRole = {
  ROLE_CUSTOMER: 'Customer',
  ROLE_ADMIN: 'Admin',
  ROLE_SELLER: 'Seller',
  ROLE_DELIVERY: 'Delivery',
};

const UserStatus = {
  ACTIVE: 'Active',
  DEACTIVATED: 'Deactivated',
};

const DeliveryStatus = {
  DELIVERED: 'Delivered',
  ON_THE_WAY: 'On the Way',
  PENDING: 'Pending',
  PROCESSING: 'Processing',
};

const DeliveryTime = {
  MORNING: 'Morning',
  AFTERNOON: 'Afternoon',
  EVENING: 'Evening',
  NIGHT: 'Night',
  DEFAULT: '',
};

const CategoryStatus = {
  ACTIVE: 'Active',
  DEACTIVATED: 'Deactivated',
};

const ProductStatus = {
  AVAILABLE: 'Available',
  DEACTIVATED: 'Deactivated',
  SOLD: 'Sold',
  UNSOLD: 'UnSold',
  UPCOMING: 'Upcoming',
  CLEARANCE: 'Clearance',
  PENDING_CLEARANCE: 'Pending Clearance',
};

const ProductOfferStatus = {
  ACTIVE: 'Active',
  CANCELLED: 'Cancelled',
  WIN: 'Win',
  LOSE: 'Lose',
};

module.exports = {
  UserRole,
  UserStatus,
  DeliveryStatus,
  DeliveryTime,
  CategoryStatus,
  ProductStatus,
  ProductOfferStatus,
};
