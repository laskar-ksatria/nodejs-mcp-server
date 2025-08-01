import { Schema, model, type Document, Types } from "mongoose";

export const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

export interface ICustomer {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  productCollections?: Types.ObjectId[];
  shopifyId?: String;
  shopifyToken?: String;
  isLogin: Boolean;
  isRegisterOnApp: Boolean;
}

export interface IModelCustomer extends ICustomer {
  _id: Types.ObjectId;
}

interface IDocument extends ICustomer, Document {}

const customerSchema = new Schema<IDocument>(
  {
    email: {
      type: String,
      trim: true,
      unique: true,
      required: [true, "Email cannot be empty!"],
      index: true,
      validate: [
        {
          validator: function (value) {
            return emailRegex.test(value);
          },
          message: (props) =>
            `${props.value} is not valid email, please fill email correctly`,
        },
        {
          validator: function (value) {
            return this.model("Customer")
              .findOne({ email: value })
              .then(function (email) {
                if (email) {
                  return false;
                } else {
                  return true;
                }
              });
          },
          message: (props) =>
            `This email is already registered. Try logging in!`,
        },
      ],
    },
    firstName: { type: String, default: null },
    lastName: { type: String, default: null },
    phone: { type: String, default: null },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

const CustomerModel = model<IDocument>("Customer", customerSchema);

export default CustomerModel;
