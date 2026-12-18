import classnames from "classnames";
import { ReactNode, useCallback, useRef, useState } from "react";

import { ArrowDropdown } from "@/assets/icons";
import { charIsLetter } from "@/utils/regexp";
import useOnClickOutside from "@/utils/useOnClickOutside";

import SvgIcon from "../SvgIcon";
import styles from "./styles.module.scss";

interface IDropdownProps {
  id: string;
  icon?: ReactNode;
  placeholder?: string;
  items?: { value: string; title: string }[];
  selected?: { title: string; value: string };
  setSelected?: React.Dispatch<
    React.SetStateAction<{ title: string; value: string } | undefined>
  >;
  describedBy?: string;
  invalid?: boolean;
  onSelect?: (value: string) => void;
}

export const Dropdown: React.FC<IDropdownProps> = ({
  id,
  icon,
  placeholder,
  items = [],
  selected,
  setSelected,
  describedBy,
  invalid = false,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const closeDropdown = useCallback(() => setIsOpen(false), []);

  useOnClickOutside(wrapperRef, closeDropdown);

  const selectItem = (item: { title: string; value: string }) => {
    setSelected?.(item);
    onSelect?.(item.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (isOpen && charIsLetter(event.key)) {
      const option = Array.from(
        listRef.current?.querySelectorAll("li") ?? [],
      ).find((item) =>
        item.textContent?.trim().toLowerCase().startsWith(event.key.toLowerCase()),
      );
      if (option) {
        listRef.current?.scrollTo({
          top: option.offsetTop,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={classnames(
          "body-xs",
          styles.input,
          icon ? styles.hasIcon : "",
          isOpen ? styles.active : "",
          selected?.value ? styles.filled : "",
          invalid ? styles.invalid : "",
        )}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-describedby={describedBy}
      >
        {icon && (
          <span className={styles.inputIcon} aria-hidden="true">
            {icon}
          </span>
        )}
        {selected?.title ?? placeholder}
        <SvgIcon
          component={<ArrowDropdown />}
          size={1.8}
          className={styles.icon}
          color={
            isOpen ? "var(--color-white)" : "var(--color-anti-flash-white)"
          }
        />
      </button>
      <ul
        ref={listRef}
        id={`${id}-list`}
        className={classnames(
          "body-xs",
          styles.list,
          isOpen ? styles.show : styles.hide,
        )}
      >
        {items.map((item) => (
          <li key={item.value} className={styles.item}>
            <button
              type="button"
              className={styles.optionButton}
              onClick={() => selectItem(item)}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;
