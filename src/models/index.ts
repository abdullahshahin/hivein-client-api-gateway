import Menu from './Menu';
import MenuNode from './MenuNode';
import Category from './Category';
import Page from './Page';
import Slug from './Slug';
import Ad from './Ad';
import Announcement from './Announcement';
import Brand from './Brand';
import Currency from './Currency';
import Product from './Product';
import ProductCategory from './ProductCategory';
import ProductCategoryProduct from './ProductCategoryProduct';
import ProductCollection from './ProductCollection';
import ProductCollectionProduct from './ProductCollectionProduct';
import ProductLabel from './ProductLabel';
import ProductLabelProduct from './ProductLabelProduct';
import ProductTag from './ProductTag';
import ProductTagProduct from './ProductTagProduct';
import ProductCrossSaleRelation from './ProductCrossSaleRelation';
import ProductVariation from './ProductVariation';
import ProductVariationItem from './ProductVariationItem';
import ProductOption from './ProductOption';
import ProductOptionValue from './ProductOptionValue';
import ProductAttributeSet from './ProductAttributeSet';
import ProductAttribute from './ProductAttribute';
import Setting from './Setting';
import Widget from './Widget';
import SimpleSlider from './SimpleSlider';
import SimpleSliderItem from './SimpleSliderItem';
import FaqCategory from './FaqCategory';
import Faq from './Faq';
import Language from './Language';
import Tag from './Tag';
import Post from './Post';
import PostTag from './PostTag';
import PostCategory from './PostCategory';
import Testimonial from './Testimonial';
import Team from './Team';
// Media models
import MediaFile from './MediaFile';
import MediaFolder from './MediaFolder';
import MediaSetting from './MediaSetting';

// Set up associations
const setupAssociations = (): void => {
  // Existing associations
  Menu.associate({ MenuNode });
  MenuNode.associate({ Menu, MenuNode });
  Category.associate({ Category });
  Page.associate({});
  Slug.associate({});
  Ad.associate({});
  Announcement.associate({});
  Brand.associate({});
  Currency.associate({});
  
  // Product-related associations
  Product.associate({ 
    Brand, 
    ProductCategory, 
    ProductCollection, 
    ProductLabel,
    ProductTag,
    ProductCrossSaleRelation,
    ProductVariation,
    ProductOption,
    ProductCategoryProduct, 
    ProductCollectionProduct,
    ProductLabelProduct,
    ProductTagProduct
  });
  ProductCategory.associate({ 
    ProductCategory, 
    Product, 
    ProductCategoryProduct 
  });
  ProductCollection.associate({ 
    Product, 
    ProductCollectionProduct 
  });
  ProductLabel.associate({ 
    Product, 
    ProductLabelProduct 
  });
  ProductTag.associate({ 
    Product, 
    ProductTagProduct 
  });
  ProductCrossSaleRelation.associate({ Product });
  ProductVariation.associate({ 
    Product, 
    ProductVariationItem 
  });
  ProductVariationItem.associate({ 
    ProductAttribute, 
    ProductVariation 
  });
  ProductOption.associate({ 
    Product, 
    ProductOptionValue 
  });
  ProductOptionValue.associate({ ProductOption });
  ProductCategoryProduct.associate({});
  ProductCollectionProduct.associate({});
  ProductLabelProduct.associate({});
  ProductTagProduct.associate({});
  ProductAttributeSet.associate({ ProductAttribute });
  ProductAttribute.associate({ 
    ProductAttributeSet,
    ProductVariationItem 
  });

  // Other model associations
  Setting.associate({});
  Widget.associate({});
  SimpleSlider.associate({ SimpleSliderItem });
  SimpleSliderItem.associate({ SimpleSlider });
  FaqCategory.associate({ Faq });
  Faq.associate({ FaqCategory });

  // Media model associations
  MediaFile.associate({ MediaFolder, MediaSetting });
  MediaFolder.associate({ MediaFile, MediaFolder });
  MediaSetting.associate({ MediaFile });

  // New model associations
  Language.associate({});
  
  // Tag associations
  Tag.associate({ Post, PostTag });
  
  // Post associations
  Post.associate({ Tag, Category, PostTag, PostCategory });
  
  // Junction table associations
  PostTag.associate({});
  PostCategory.associate({});
  
  // Testimonial and Team associations
  Testimonial.associate({});
  Team.associate({});
};

export {
  Menu,
  MenuNode,
  Category,
  Page,
  Slug,
  Ad,
  Announcement,
  Brand,
  Currency,
  Product,
  ProductCategory,
  ProductCategoryProduct,
  ProductCollection,
  ProductCollectionProduct,
  ProductLabel,
  ProductLabelProduct,
  ProductTag,
  ProductTagProduct,
  ProductCrossSaleRelation,
  ProductVariation,
  ProductVariationItem,
  ProductOption,
  ProductOptionValue,
  ProductAttributeSet,
  ProductAttribute,
  Setting,
  Widget,
  SimpleSlider,
  SimpleSliderItem,
  FaqCategory,
  Faq,
  Language,
  Tag,
  Post,
  PostTag,
  PostCategory,
  Testimonial,
  Team,
  MediaFile,
  MediaFolder,
  MediaSetting,
  setupAssociations
};