import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "./config";

/* =========================================================
   CATEGORIES
========================================================= */

export const getCategories = async () => {
  const q = query(
    collection(db, "categories"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const addCategory = async (title) => {
  return await addDoc(collection(db, "categories"), {
    title,
    createdAt: Date.now(),
  });
};

export const updateCategory = async (id, title) => {
  const categoryRef = doc(db, "categories", id);

  return await updateDoc(categoryRef, {
    title,
  });
};

export const deleteCategory = async (id) => {
  return await deleteDoc(doc(db, "categories", id));
};

/* =========================================================
   COURSES
========================================================= */

export const getCourses = async () => {
  const q = query(
    collection(db, "courses"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const getCourse = async (id) => {
  const courseRef = doc(db, "courses", id);

  const snapshot = await getDoc(courseRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};

export const addCourse = async (course) => {
  return await addDoc(collection(db, "courses"), {
    ...course,
    createdAt: Date.now(),
  });
};

export const updateCourse = async (id, course) => {
  const courseRef = doc(db, "courses", id);

  return await updateDoc(courseRef, {
    ...course,
    updatedAt: Date.now(),
  });
};

export const deleteCourse = async (id) => {
  return await deleteDoc(doc(db, "courses", id));
};

/* =========================================================
   USERS
========================================================= */

export const getUsers = async () => {
  const snapshot = await getDocs(
    collection(db, "users")
  );

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

/* =========================================================
   ORDERS
========================================================= */

export const getOrders = async () => {
  const q = query(
    collection(db, "orders"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const updateOrder = async (id, data) => {
  const orderRef = doc(db, "orders", id);

  return await updateDoc(orderRef, {
    ...data,
    updatedAt: Date.now(),
  });
};