import { createSlice } from "@reduxjs/toolkit";
import { PAGINATION } from "../../constants";

const ITEMS_PER_PAGE = PAGINATION.ITEMS_PER_PAGE;

const initialState = {
  // Product filters
  searchQuery: "",
  selectedCategory: "",

  // Modal states
  isProductDetailOpen: false,
  isEditModalOpen: false,
  isDeleteConfirmOpen: false,

  // Currently selected product ID
  selectedProductId: null,

  // Pagination for infinite scroll
  displayedCount: ITEMS_PER_PAGE,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      // Reset displayed count when search changes
      state.displayedCount = ITEMS_PER_PAGE;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      // Reset displayed count when category changes
      state.displayedCount = ITEMS_PER_PAGE;
    },
    openProductDetail: (state, action) => {
      state.selectedProductId = action.payload;
      state.isProductDetailOpen = true;
    },
    closeProductDetail: (state) => {
      state.isProductDetailOpen = false;
      state.selectedProductId = null;
    },
    openEditModal: (state) => {
      state.isEditModalOpen = true;
    },
    closeEditModal: (state) => {
      state.isEditModalOpen = false;
    },
    openDeleteConfirm: (state) => {
      state.isDeleteConfirmOpen = true;
    },
    closeDeleteConfirm: (state) => {
      state.isDeleteConfirmOpen = false;
    },
    loadMore: (state) => {
      state.displayedCount += ITEMS_PER_PAGE;
    },
    resetFilters: (state) => {
      state.searchQuery = "";
      state.selectedCategory = "";
      state.displayedCount = ITEMS_PER_PAGE;
    },
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  openProductDetail,
  closeProductDetail,
  openEditModal,
  closeEditModal,
  openDeleteConfirm,
  closeDeleteConfirm,
  loadMore,
  resetFilters,
} = uiSlice.actions;

// Selectors
export const selectSearchQuery = (state) => state.ui.searchQuery;
export const selectSelectedCategory = (state) => state.ui.selectedCategory;
export const selectIsProductDetailOpen = (state) =>
  state.ui.isProductDetailOpen;
export const selectIsEditModalOpen = (state) => state.ui.isEditModalOpen;
export const selectIsDeleteConfirmOpen = (state) =>
  state.ui.isDeleteConfirmOpen;
export const selectSelectedProductId = (state) => state.ui.selectedProductId;
export const selectDisplayedCount = (state) => state.ui.displayedCount;

export default uiSlice.reducer;
