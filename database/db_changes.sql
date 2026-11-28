-- jbr 30.08.2015

CREATE DATABASE sakila;

CREATE TABLE IF NOT EXISTS `sakila`.`Groups` (
    `id` INT NOT NULL AUTO_INCREMENT ,
    `name` VARCHAR(45) NOT NULL ,
    PRIMARY KEY (`id`) )
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `sakila`.`User` (
    `id` INT NOT NULL AUTO_INCREMENT ,
    `name` VARCHAR(100) NOT NULL ,
    `userName` VARCHAR(20) NOT NULL ,
    `password` VARCHAR(100) NOT NULL ,
    `email` VARCHAR(100) NOT NULL ,
    `picture` VARCHAR(100) NULL ,
    `Group_id` INT NOT NULL ,
    PRIMARY KEY (`id`, `Group_id`) ,
    UNIQUE INDEX `userName_UNIQUE` (`userName` ASC) ,
    INDEX `fk_User_Group1_idx` (`Group_id` ASC) ,
    CONSTRAINT `fk_User_Group1`
    FOREIGN KEY (`Group_id` )
    REFERENCES `sakila`.`Groups` (`id` )
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;

INSERT INTO `sakila`.`Groups` (`name`) VALUES ('admin');
INSERT INTO `sakila`.`User` (`name`, `userName`,
`password`,
`email`, `Group_id`)
VALUES ('Loiane Groner', 'loiane',
'$2a$10$2a4e8803c91cc5edca222evoNPfhdRyGEG9RZcg7.qGqTjuCgXKda',
'me@loiane.com', '1');

INSERT INTO `sakila`.`User` (`name`, `userName`,
`password`,
`email`, `Group_id`)
VALUES ('JB', 'a',
MD5('a'),
'a@a.com', '1');

CREATE TABLE IF NOT EXISTS `sakila`.`menu` (
    `id` INT NOT NULL AUTO_INCREMENT ,
    `text` VARCHAR(45) NOT NULL ,
    `iconCls` VARCHAR(15) NULL ,
    `className` VARCHAR(45) NULL ,
    `menu_id` INT NULL ,
    PRIMARY KEY (`id`) ,
    INDEX `fk_menu_menu1_idx` (`menu_id` ASC) ,
    CONSTRAINT `fk_menu_menu1`
    FOREIGN KEY (`menu_id` )
    REFERENCES `sakila`.`menu` (`id` )
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `sakila`.`permissions` (
    `menu_id` INT NOT NULL ,
    `groups_id` INT NOT NULL ,
    PRIMARY KEY (`menu_id`, `groups_id`) ,
    INDEX `fk_permissions_groups1_idx` (`groups_id` ASC) ,
    CONSTRAINT `fk_permissions_menu1`
    FOREIGN KEY (`menu_id` )
    REFERENCES `sakila`.`menu` (`id` )
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
    CONSTRAINT `fk_permissions_groups1`
    FOREIGN KEY (`groups_id` )
    REFERENCES `sakila`.`groups` (`id` )
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;

INSERT INTO `menu` (`id`,`text`,`iconCls`,`className`,`menu_id`)
VALUES
(1,'menu1','fa fa-group fa-lg',NULL,NULL),
(2,'menu11','xf0c0','panel',1),
(3,'menu12','xf007','panel',1),
(4,'staticData','fa fa-database fa-lg',NULL,NULL),
(5,'actors','xf005','panel',4),
(6,'categories','xf013','panel',4),
(7,'languages','xf1ab','panel',4),
(8,'cities','xf018','panel',4),
(9,'countries','xf0ac','panel',4),
(10,'cms','fa fa-film fa-lg',NULL,NULL),
(11,'films','xf1c8','panel',10),
(12,'reports','fa fa-line-chart fa-lg',NULL,NULL),
(13,'salesfilmcategory','xf200','panel',12);

INSERT INTO `permissions` (`menu_id`,`groups_id`) VALUES
(1,1), (2,1), (3,1), (4,1), (5,1), (6,1), (7,1),
(8,1), (9,1), (10,1), (11,1), (12,1), (13,1);

-- jbr 16.09.2015
UPDATE `sakila`.`menu` SET `className`='user' WHERE `id`='3';

-- jbr 19.09.2015
CREATE TABLE category (
  category_id TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(25) NOT NULL,
  last_update TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY  (category_id)
)ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE language (
  language_id TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name CHAR(20) NOT NULL,
  last_update TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (language_id)
)ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE actor (
  actor_id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name VARCHAR(45) NOT NULL,
  last_name VARCHAR(45) NOT NULL,
  last_update TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY  (actor_id),
  KEY idx_actor_last_name (last_name)
)ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE country (
  country_id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  country VARCHAR(50) NOT NULL,
  last_update TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY  (country_id)
)ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE city (
  city_id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  city VARCHAR(50) NOT NULL,
  country_id SMALLINT UNSIGNED NOT NULL,
  last_update TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY  (city_id),
  KEY idx_fk_country_id (country_id),
  CONSTRAINT `fk_city_country` FOREIGN KEY (country_id) REFERENCES country (country_id) ON DELETE RESTRICT ON UPDATE CASCADE
)ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- -----

UPDATE `sakila`.`menu` SET `className`='actorsgrid' WHERE
`id`='5';
UPDATE `sakila`.`menu` SET `className`='categoriesgrid' WHERE
`id`='6';
UPDATE `sakila`.`menu` SET `className`='languagesgrid' WHERE
`id`='7';
UPDATE `sakila`.`menu` SET `className`='citiesgrid' WHERE
`id`='8';
UPDATE `sakila`.`menu` SET `className`='countriesgrid' WHERE
`id`='9';